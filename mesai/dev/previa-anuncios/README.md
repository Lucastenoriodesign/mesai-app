# Prévia dos anúncios (22/12/2026)

Destaque patrocinado e cupom, montados sobre o app real com lojas **fictícias**. Nada daqui vai para o site ou para o app: só `v2/` é publicado.

Gerar os prints, dentro de `mesai/v2`:

    python3 -m http.server 8127 &
    NODE_PATH=$(npm root -g) node ../dev/previa-anuncios/prints.js PASTA_DE_SAIDA

Para virar função de verdade falta: tabela de campanhas e cupons no Supabase, código único por pessoa validado no servidor, cadastro no painel, contagem de visualizações e toques, e marcar "Contém anúncios" no Play Console.
