// ============================================================
// LISTA DE PRODUTOS DA VITRINE — Achadinhos da Ale
// Atualizada automaticamente a partir da "Planilha de postagens" no Drive.
// numero = o número que aparece no vídeo ("ACHADINHO #1")
// ============================================================

const LINK_GRUPO_WHATSAPP = "https://chat.whatsapp.com/SEU-LINK-AQUI";

const PRODUTOS = [
  { numero: 42, nome: "Cômoda infantil organizadora 4 gavetas", loja: "Shopee", preco: "", de: "", foto: "img/produto42.jpg", link: "https://s.shopee.com.br/9pgd7PUXtu" },
  { numero: 41, nome: "Sandália rasteira com strass", loja: "Shopee", preco: "", de: "", foto: "img/produto41.jpg", link: "https://s.shopee.com.br/9KkMUdLdat" },
  { numero: 40, nome: "Playground infantil 6 em 1", loja: "Shopee", preco: "", de: "", foto: "img/produto40.jpg", link: "https://s.shopee.com.br/8po5v3u0f2" },
  { numero: 39, nome: "Kit 3 macacões de bebê 100% algodão", loja: "Shopee", preco: "", de: "", foto: "img/produto39.jpg", link: "https://s.shopee.com.br/1Li4zasU2s" },
  { numero: 38, nome: "Sandália Mini Melissa Fly", loja: "Shopee", preco: "", de: "", foto: "img/produto38.jpg", link: "https://s.shopee.com.br/40ip4mSc4v" },
  { numero: 37, nome: "Sérum facial Melu by Ruby Rose", loja: "Shopee", preco: "", de: "", foto: "img/produto37.jpg", link: "https://s.shopee.com.br/qlnKu0B52" },
  { numero: 36, nome: "Loção hidratante CeraVe 200ml", loja: "Shopee", preco: "", de: "", foto: "img/produto36.jpg", link: "https://s.shopee.com.br/LpWjvqRCy" },
  { numero: 35, nome: "Kit 10 caixas de lembrancinha de Natal", loja: "Shopee", preco: "", de: "", foto: "img/produto35.jpg", link: "https://s.shopee.com.br/AKcr9IpkVg" },
  { numero: 34, nome: "Triciclo infantil com haste", loja: "Shopee", preco: "", de: "", foto: "img/produto34.jpg", link: "https://s.shopee.com.br/3LT6oYr6Bx" },
  { numero: 33, nome: "Boneca Metoo Candy School", loja: "Shopee", preco: "", de: "", foto: "img/produto33.jpg", link: "https://s.shopee.com.br/6fjYfrzgjj" },
  { numero: 32, nome: "Kit 5 fraldas bordadas com nome", loja: "Shopee", preco: "", de: "", foto: "img/produto32.jpg", link: "https://s.shopee.com.br/5AukmOtBqz" },
  { numero: 31, nome: "Estojo escolar 4 camadas 72 furos", loja: "Shopee", preco: "", de: "", foto: "img/produto31.jpg", link: "https://s.shopee.com.br/1BOaNYy9NM" },
  { numero: 30, nome: "Meia de compressão (kit 3 pares)", loja: "Shopee", preco: "", de: "", foto: "img/produto30.jpg", link: "https://s.shopee.com.br/30qEE1LuT7" },
  { numero: 29, nome: "Fralda de boca bordada com nome", loja: "Shopee", preco: "", de: "", foto: "img/produto29.jpg", link: "https://s.shopee.com.br/907RrWf9yk" },
  { numero: 28, nome: "Banheira dobrável de bebê premium", loja: "Shopee", preco: "", de: "", foto: "img/produto28.jpg", link: "https://s.shopee.com.br/3qPLh5eGEo" },
  { numero: 27, nome: "Luz noturna projetor de dinossauro", loja: "Shopee", preco: "", de: "", foto: "img/produto27.jpg", link: "https://s.shopee.com.br/7fc4CK2gi2" },
  { numero: 26, nome: "Caneta 3D infantil com 3 filamentos", loja: "Shopee", preco: "", de: "", foto: "img/produto26.jpg", link: "https://s.shopee.com.br/2BH7cyWjRs" },
  { numero: 25, nome: "Prancha alisadora Titanium 450°F", loja: "Shopee", preco: "", de: "", foto: "img/produto25.jpg", link: "https://s.shopee.com.br/4Vf20jDUbu" },
  { numero: 24, nome: "Lava-louças portátil Praxis", loja: "Shopee", preco: "", de: "", foto: "img/produto24.jpg", link: "https://s.shopee.com.br/9V3gqG5Ttj" },
  { numero: 23, nome: "Máquina de waffles elétrica", loja: "Shopee", preco: "", de: "", foto: "img/produto23.jpg", link: "https://s.shopee.com.br/7fc2Ik3Zc6" },
  { numero: 22, nome: "Cadeira ninho suspenso de fibra", loja: "Shopee", preco: "", de: "", foto: "img/produto22.jpg", link: "https://s.shopee.com.br/7fc2IfaOI8" },
  { numero: 21, nome: "Kit mochila 3D Skye Patrulha Canina", loja: "Shopee", preco: "", de: "", foto: "img/produto21.jpg", link: "https://s.shopee.com.br/1BOXJdBjA2" },
  { numero: 20, nome: "Kit 4 utensílios de silicone rosa", loja: "Shopee", preco: "", de: "", foto: "img/produto20.jpg", link: "https://s.shopee.com.br/3B9ajDQrQ5" },
  { numero: 19, nome: "Kit 19 utensílios de cozinha", loja: "Shopee", preco: "", de: "", foto: "img/produto19.jpg", link: "https://s.shopee.com.br/7VIZssVJ5P" },
  { numero: 18, nome: "Centopeia musical Buba", loja: "Shopee", preco: "", de: "", foto: "img/produto18.jpg", link: "https://s.shopee.com.br/2gDJhnExhj" },
  { numero: 17, nome: "Cozinha infantil retrô com geladeira", loja: "Shopee", preco: "", de: "", foto: "img/produto17.jpg", link: "https://s.shopee.com.br/20xcuwPjug" },
  { numero: 16, nome: "Brinquedo musical Preguicinha", loja: "Shopee", preco: "", de: "", foto: "img/produto16.jpg", link: "https://s.shopee.com.br/1Lhw7HLecZ" },
  { numero: 15, nome: "Kit L'Oréal Absolut Repair", loja: "Shopee", preco: "", de: "", foto: "img/produto15.jpg", link: "https://s.shopee.com.br/gSF9zpryn" },
  { numero: 14, nome: "Motinha infantil 4 rodas", loja: "Shopee", preco: "", de: "", foto: "img/produto14.jpg", link: "https://s.shopee.com.br/BVv3FeEaO" },
  { numero: 13, nome: "Kit 6 peças bebê menino", loja: "Shopee", preco: "", de: "", foto: "img/produto13.jpg", link: "https://s.shopee.com.br/4B27IYsfpq" },
  { numero: 12, nome: "Copo térmico infantil Buba", loja: "Shopee", preco: "", de: "", foto: "img/produto12.jpg", link: "https://s.shopee.com.br/1W1LlyMZIt" },
  { numero: 11, nome: "Kit Seda Cachos Definidos", loja: "Shopee", preco: "", de: "", foto: "img/produto11.jpg", link: "https://s.shopee.com.br/5fqui1TQw2" },
  { numero: 10, nome: "Colônia Dr. Botica Boti Baby", loja: "Shopee", preco: "", de: "", foto: "img/produto10.jpg", link: "https://s.shopee.com.br/AKckGXvHUj" },
  { numero: 9, nome: "Lava-roupas OMO líquido 1,8L", loja: "Shopee", preco: "", de: "", foto: "img/produto9.jpg", link: "https://s.shopee.com.br/1LhvXQqxBH" },
  { numero: 8, nome: "Conjunto alfaiataria Juliana", loja: "Shopee", preco: "", de: "", foto: "img/produto8.jpg", link: "https://s.shopee.com.br/7VIXlodyx0" },
  { numero: 7, nome: "Poltrona orgânica bouclé com puff", loja: "Shopee", preco: "", de: "", foto: "img/produto7.jpg", link: "https://s.shopee.com.br/2qWiCiZt8L" },
  { numero: 6, nome: "Vestido longo de viscolinho", loja: "Shopee", preco: "", de: "", foto: "img/produto6.jpg", link: "https://s.shopee.com.br/8KrekNue8E" },
  { numero: 5, nome: "Cortador de legumes 14 em 1", loja: "Shopee", preco: "", de: "", foto: "img/produto5.jpg", link: "https://s.shopee.com.br/20xbBB9t5d" },
  { numero: 4, nome: "Mochila Puket color block rosa", loja: "Shopee", preco: "", de: "", foto: "img/produto4.jpg", link: "https://s.shopee.com.br/5VXRPGRSxF" },
  { numero: 3, nome: "Potes de vidro herméticos 370ml", loja: "Shopee", preco: "", de: "", foto: "img/produto3.jpg", link: "https://s.shopee.com.br/50bB92YfgK" },
  { numero: 2, nome: "Kit mochila de rodinha Patrulha Canina", loja: "Shopee", preco: "", de: "", foto: "img/produto2.jpg", link: "https://s.shopee.com.br/4B23onXMHh" },
  { numero: 1, nome: "Chinelo floral Mar&Sol", loja: "Shopee", preco: "", de: "", foto: "img/produto1.jpg", link: "https://s.shopee.com.br/6VPvjwYuoe" },
];
