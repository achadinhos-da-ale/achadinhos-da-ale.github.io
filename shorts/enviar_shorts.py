"""
enviar_shorts.py — Sobe os Shorts do Achadinhos da Ale agendados no YouTube.

Roda no GitHub Actions (.github/workflows/shorts.yml) sempre que
shorts/agenda.json muda, e uma vez por dia para tentar de novo o que faltou.

agenda.json: lista de
  {"numero": 120, "video": "videos/achadinho-120.mp4",
   "titulo": "...", "descricao": "...", "publicar_em": "2026-12-31T08:00:00-03:00"}

O que já subiu fica em shorts/enviados.json (número -> id do vídeo), para
nunca subir duas vezes. As chaves vêm dos segredos do repositório:
YT_CLIENT_ID, YT_CLIENT_SECRET e YT_REFRESH_TOKEN.
"""

import datetime as dt
import json
import os
import sys
from pathlib import Path

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

RAIZ = Path(__file__).resolve().parent.parent
AGENDA = RAIZ / "shorts" / "agenda.json"
ENVIADOS = RAIZ / "shorts" / "enviados.json"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube"]
TAGS = ["achadinhos", "achadinhos da ale", "achados", "shorts"]
CATEGORIA = "26"  # Howto & Style


def carregar(caminho, padrao):
    try:
        return json.loads(caminho.read_text(encoding="utf-8"))
    except Exception:
        return padrao


def conectar():
    faltando = [k for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN") if not os.environ.get(k)]
    if faltando:
        print("Faltam os segredos no GitHub: " + ", ".join(faltando))
        sys.exit(1)
    creds = Credentials(
        None,
        refresh_token=os.environ["YT_REFRESH_TOKEN"],
        client_id=os.environ["YT_CLIENT_ID"],
        client_secret=os.environ["YT_CLIENT_SECRET"],
        token_uri="https://oauth2.googleapis.com/token",
        scopes=SCOPES,
    )
    return build("youtube", "v3", credentials=creds, cache_discovery=False)


def limpar(texto, limite):
    texto = (texto or "").replace("<", "").replace(">", "").strip()
    return texto[:limite]


def main():
    agenda = carregar(AGENDA, [])
    enviados = carregar(ENVIADOS, {})
    agora = dt.datetime.now(dt.timezone.utc)

    pendentes = [a for a in agenda if str(a["numero"]) not in enviados]
    if not pendentes:
        print("Nada novo para subir.")
        return

    yt = conectar()
    canal = yt.channels().list(mine=True, part="snippet").execute()
    nome = canal["items"][0]["snippet"]["title"] if canal.get("items") else "?"
    print(f"Canal: {nome}")

    mudou = False
    for item in sorted(pendentes, key=lambda a: a["publicar_em"]):
        n = str(item["numero"])
        quando = dt.datetime.fromisoformat(item["publicar_em"]).astimezone(dt.timezone.utc)
        arquivo = RAIZ / item["video"]
        if not arquivo.exists():
            print(f"#{n}: vídeo não encontrado ({item['video']}), pulando.")
            continue
        if quando < agora + dt.timedelta(minutes=20):
            print(f"#{n}: horário já passou ({item['publicar_em']}), não subi.")
            enviados[n] = {"status": "horario_passou"}
            mudou = True
            continue

        body = {
            "snippet": {
                "title": limpar(item["titulo"], 100),
                "description": limpar(item["descricao"], 4900),
                "tags": TAGS,
                "categoryId": CATEGORIA,
                "defaultLanguage": "pt-BR",
                "defaultAudioLanguage": "pt-BR",
            },
            "status": {
                "privacyStatus": "private",
                "publishAt": quando.strftime("%Y-%m-%dT%H:%M:%SZ"),
                "selfDeclaredMadeForKids": False,
                "containsSyntheticMedia": True,
            },
        }
        try:
            media = MediaFileUpload(str(arquivo), mimetype="video/mp4", chunksize=-1, resumable=True)
            req = yt.videos().insert(part="snippet,status", body=body, media_body=media)
            resp = None
            while resp is None:
                _, resp = req.next_chunk()
            enviados[n] = {"id": resp["id"], "publicar_em": item["publicar_em"]}
            mudou = True
            print(f"#{n}: agendado para {item['publicar_em']} -> https://youtu.be/{resp['id']}")
        except HttpError as e:
            texto = e.content.decode("utf-8", "ignore") if hasattr(e, "content") else str(e)
            if "quotaExceeded" in texto or "uploadLimitExceeded" in texto:
                print(f"#{n}: cota diária do YouTube acabou. Tento de novo na próxima rodada.")
                break
            print(f"#{n}: erro do YouTube: {texto[:500]}")

    if mudou:
        ENVIADOS.write_text(json.dumps(enviados, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
