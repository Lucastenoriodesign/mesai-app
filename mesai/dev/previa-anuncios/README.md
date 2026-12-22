# Prévia dos anúncios (22/12/2026)

Destaque patrocinado e cupom, montados sobre o app real com lojas **fictícias**. Nada daqui vai para o site ou para o app: só `v2/` é publicado.

Gerar os prints, dentro de `mesai/v2`:

    python3 -m http.server 8127 &
    NODE_PATH=$(npm root -g) node ../dev/previa-anuncios/prints.js PASTA_DE_SAIDA

**Virou função de verdade em 22/12/2026:** `v2/js/ofertas.js`, `v2/css/ofertas.css`, Painel › Ofertas e as funções do banco descritas em `db/README.md`. Esta pasta fica só como registro do visual aprovado.
