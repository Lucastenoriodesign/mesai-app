# Mesaí — contexto para o Claude Code

App de Lucas Tenório (empresário individual "LUCAS TENORIO SILVA 12070853403", CNPJ 45.165.617/0001-03, sede em Palmeira dos Índios/AL; **não existe empresa "Mesaí App LTDA"**; D-U-N-S **818284223** em nome de LUCAS TENORIO SILVA, recebido por e-mail da Apple). Guia de restaurantes, lanchonetes e cafés **para comer no local** (não é delivery), começando pela parte alta de Maceió (Cidade Universitária, Graciliano Ramos e vizinhos). Fale com o Lucas em português, direto e sem enrolação.

## Onde está cada coisa
- `v2/` — **o app** (HTML/CSS/JS puro, sem build). É o que vai ao ar.
  - `index.html`, `css/tokens.css` (cores e medidas da marca), `css/app.css`, `js/app.js` (telas e lógica), `js/api.js` (Supabase via REST), `js/sync.js` (login, conta, comentários), `js/native.js` (ponte com recursos do celular), `js/data.js` (lugares locais).
  - `termos.html`, `privacidade.html` (LGPD, contato beyonddesign.empresa@gmail.com).
  - `download/mesai.apk` — app Android v1.0 publicado para download.
  - `sw.js` — service worker em modo **rede primeiro**. A cada mudança de CSS/JS: subir o `?v=` em `index.html` **e** a `VERSAO` do `sw.js`.
  - `tests/smoke.js` — teste rápido com Playwright (`python3 -m http.server 8124` em `v2/` e depois `BASE=http://localhost:8124 node tests/smoke.js`). Duas falhas antigas esperadas: ele ainda supõe check-in de 10 pontos e moderação manual — atualizar o teste, não o app.
- `native/` — app nativo com **Capacitor** (iOS e Android). `npm run sync` copia `v2/` para `www/` e sincroniza. Ver `native/README.md`.
  - ID do app: Android na Google Play = `com.beyonddesign.mesai` (15/12/2026: `com.mesaiapp.app` já estava em uso na Play; só o `applicationId` mudou, o código continua no pacote `com.mesaiapp.app` e o endereço de volta do login segue `com.mesaiapp.app://login`). iOS segue `com.mesaiapp.app`. Ícone e splash gerados de `native/assets/`.
  - Envio para a Google Play pela API (21/12/2026): conta de serviço `mesai-play-envio` (só leitura + faixas de teste), chave em `~/Documents/mesai-chave-android/play-api.json` no Mac (fora do Git). Scripts no Mac: `scripts/play-teste.sh` (só leitura) e `scripts/play-enviar.sh ARQUIVO.aab NOME "notas"` (envia ao teste fechado/alpha). Gerar o AAB: workflow `mesai-android-aab.yml` por workflow_dispatch com version_code e version_name; baixar no Mac com `gh run download`. Versão 1.6 (código 16) enviada ao alpha em 21/12/2026. Última enviada ao teste fechado: **1.7 (código 17), 22/12/2026**; a próxima usa o código 18.
  - Assinatura Android: chave criada em 12/12/2026 no Mac do Lucas, em `~/Documents/mesai-chave-android/` (`mesai-release.jks` + `keystore.properties`, alias `mesai`, SHA-256 51:84:04:A5…:2A:76). Fica **fora do Git**; cópia de `keystore.properties` em `native/android/` (ignorada). O APK v1.0 antigo foi assinado com outra chave que se perdeu: quem tem ele instalado precisa desinstalar antes de instalar o novo.
  - iOS: o Mac do Lucas tem macOS antigo e o Xcode atual não instala; alternativa é build na nuvem. Distribuição no iPhone depende da conta Apple Developer (D-U-N-S pedido em 16/11/2026, aguardando).

## Ver ao vivo (iPhone ao lado do terminal)
- Quando o Lucas pedir "modo ao vivo": rode `./dev/ao-vivo.sh` em segundo plano (serve `v2/` em http://localhost:8124 com recarga automática via live-server e abre `dev/iphone.html`, um iPhone com o app dentro). Detalhes em `dev/README.md`.
- `?primeiro-acesso=1` na URL mostra as boas-vindas de novo.

## Publicação
- Site: https://lucastenoriodesign.github.io/mesai-app/ — publica sozinho pelo workflow `.github/workflows/mesai-pages.yml` a cada push na branch `claude/mesai-projeto-continuacao-xavx7b` (pasta `mesai/v2`).
- Supabase: projeto `qheadmopevmckkmugugy`. Tabelas `places`, `profiles`, `comments`, `checkins`, `saved_places`, `ambience_marks`, `suggestions`, `admins`; bucket `avatars`. Tudo com RLS. Moderação **automática** por filtro de palavras (`private.banned_terms` + trigger `comments_moderate_trg`). Exclusão de conta pela função `public.delete_my_account()` (bloqueada para a conta dona).
- Papéis: só DONO (o Lucas, tabela `admins`) e USUÁRIO.

## Decisões já tomadas (não desfazer sem o Lucas pedir)
- **Planos escondidos no site e nas lojas** (decisão do Lucas em 14/12/2026): `planos: false` em `v2/js/config.js`; além disso `native/scripts/copy-web.js` grava `planos: false` no app da Google Play/App Store até existir cobrança pela loja.
- **Oferta especial de volta** (decisão do Lucas em 25/11/2026): `planos: true`; última tela das boas-vindas é "Oferta especial" com 7 dias grátis e depois R$ 29,90/mês (anual R$ 199,90 com 1º ano por R$ 99,90 para todos os usuários, decisão de 13/12/2026; mensal R$ 29,90; aba "Para seu estabelecimento" com Destaque R$ 49 e Premium R$ 99, só registra interesse; teste de 7 dias em `trialLeft`). Ainda sem cobrança real. Histórico: **Planos escondidos** (decisão do Lucas em 24/11/2026): `planos: false` em `v2/js/config.js` esconde banner do Mesaí+, linha "Planos" do Perfil e a tela de oferta das boas-vindas; os recursos do Mesaí+ ficam liberados para todos. Para religar, `planos: true`. Histórico: **Mensalidade de volta** (decisão do Lucas em 16/11/2026): tela do Mesaí Plus no fim das boas-vindas, banner do Mesaí+ e "Planos" no Perfil estão ativos. Ainda **não há cobrança real** (o texto da tela diz isso). Antes de cobrar: os recursos prometidos (listas compartilháveis, alertas de lugar novo, pontos que viram vantagens) precisam existir, e no iPhone a cobrança tem que ser pela compra dentro do app da Apple.
- **Revisão geral de 22/12/2026** (pedido do Lucas: "corrija e implemente tudo que você sugeriu"):
  - Ver um lugar **não pede conta** (substitui a regra de 14/12); conta só para salvar, comentar, check-in, denunciar e bloquear.
  - Início: "Aberto agora" (cartões grandes) ou "Próximos a abrir", cartão **Decide pra mim** (folha `decide`), coleções por situação (`colecoes()`), shopping. As fileiras por categoria saíram; as categorias ficam nos círculos do topo.
  - Cabeçalho único em todas as telas (classe `top1` no body).
  - Dados novos em `js/data.js`: `pr` [mín, máx] por pessoa (faixa do Google; mín 1 = "Até"), `tags` (pratos citados em avaliações 4+ ou no cadastro), `dif`, `mo`, `kid`, `pet`, `gp` (1 = conferido no Google em 22/12/2026). Nunca preencher sem fonte.
  - Fotos: capas usam miniaturas em `assets/thumbs/<nome>.webp` (560 px). Foto nova em `assets/places/` precisa da miniatura (o teste `decidir-e-busca` acusa).
  - Excluir post ou conta apaga antes as fotos do bucket `comment-photos`. `admin_metrics` só responde ao dono logado.
  - Abertura em `js/abertura.js`, carregada antes do resto. Sem botões "em breve" (Número, Resgatar).
- Boas-vindas com 3 telas (Descobrir, Comunidade, Salve e vá), aprovadas pelo Lucas. Ilustrações ainda provisórias.
- **Cadastro com X** (decisão do Lucas em 14/12/2026, substitui o "obrigatório" do mesmo dia): a tela de entrada aparece depois da abertura com um X para fechar; salvar, comentar, check-in, denunciar ou bloquear sem conta chama `pedirConta(motivo, depois)` e, depois de entrar, a ação continua. Link compartilhado (`?lugar=`) abre o lugar sem pedir conta. Antes: **Cadastro obrigatório** (14/12/2026, substituiu a de 24/11): depois da abertura, quem não tem conta vê a tela `js/boas-vindas.js` (foto, "Entrar com e-mail" por código de 6 dígitos, ou senha) e só usa o app depois de entrar. Nos testes locais, `localStorage mesai-teste-sem-login=1` pula a tela (só em localhost). O código por e-mail exige o SMTP próprio e `{{ .Token }}` nos modelos de e-mail do Supabase. Histórico: primeiro acesso abria direto as boas-vindas, **sem tela de login obrigatória** (decisão do Lucas em 24/11/2026). A conta é pedida só quando a pessoa tenta comentar, salvar na nuvem ou fazer check-in. O botão do Google só aparece com `googleLogin: true`.
- Sem texto de bastidor para o usuário ("servidor", "neste aparelho", "preços sugeridos"): fale do benefício, não da técnica.
- Redes de hambúrguer do shopping (Burger King, Bob's, McDonald's) ficam em Hamburguerias; KFC em Restaurantes.
- Menu inferior: Início, Buscar, **Salvos**, Comunidade, Perfil (24/11/2026: "Em alta" saiu do menu até haver dados reais de check-in; a tela continua em `#/em-alta`).
- Hub da home: saudação pelo horário de Maceió + bairro + sino; categorias 4×2 no singular (Restaurante, Hamburgueria, Pizzaria, Lanchonete, Pastelaria, Cafeteria e padaria, Açaíteria); depois banners; depois o resto.
- Notificações são montadas com dados reais (lugar do dia, lugares novos, pontos). Nada de exemplo inventado.
- Crianças/pets (`kid`, `pet`) e coordenadas (`lat`, `lng`) só com fonte verificável; sem fonte, fica "Não informado".

## Segurança
- `v2/js/seguranca.js` aplica CSP e anti-clickjacking fora de localhost (`?csp=1` testa). Sem JS inline (`onerror` etc.): use `data-oe` ou ouvintes. Todo texto de usuário passa por `esc()`.
- Travas do servidor (`agencia/sql/` 01, 03, 03b e 04) **aplicadas** em 05/12/2026: RLS em todas as tabelas, pontos protegidos, check-in com data do servidor, anti-spam (comentários, sugestões, marcações, denúncias), bucket `avatars` só imagem até 2 MB. Premium (`hasPlus`) ainda é só no app: validar no servidor antes de cobrar.
- Auditoria de segurança (14 controles) em 13/12/2026: nome de perfil limitado a 40 caracteres, sem `<>` e com filtro de palavras; foto de perfil só do bucket `avatars` da própria conta (trigger `profiles_validate_trg`); visitante sem conta perdeu permissões de escrita e leitura das tabelas privadas (fica só leitura de `places`, `comments` e `ambience_marks`). Pendentes do Lucas: ligar proteção contra senhas vazadas no Supabase e restringir/trocar a chave do Google Places.

## Agência (um agente por setor)
- Os agentes ficam em `.claude/agents/` e o mapa está em `AGENCIA.md` (dados, fotos, dev, QA, design, backend, comunidade, marketing, legal, nativo/lojas). A sessão principal coordena; antes de publicar, o `qa-testes` reporta.

## Regras de trabalho
- Nunca inventar lugar, avaliação, foto, horário, preço ou telefone. Só publicar lugar verificado.
- Só fica no app lugar com foto de capa de verdade (fachada, salão ou mesas da própria loja). Sem capa, sai do app (decisão do Lucas em 13/12/2026).
- Ofertas das lojas (`v2/js/ofertas.js`, Painel › Ofertas): prontas e **desligadas** por decisão do Lucas (22/12/2026). Só ele liga. Sempre com a etiqueta "Patrocinado", no máximo um destaque por lista, só lugar aberto, sem bebida alcoólica, e só com autorização da loja. Passos antes de ligar em `db/README.md`.
- Fotos de cada lugar (`fotos` em `v2/js/data.js`): capa = ambiente presencial (salão, mesas, fachada); fotos de prato só depois. Sem foto do ambiente, avisar o Lucas em vez de usar prato como capa sem avisar. Formato 4:3, ~1200x900, JPEG otimizado em `v2/assets/places/`; foto de terceiro leva crédito em `fa` (caminho: autor) ou `fs`. O crédito não aparece sobre a foto (pedido do Lucas, 22/12/2026): fica em Perfil › Sobre › Créditos das fotos, montado de `fa`. Preferir sempre fotos atuais.
- Pedir confirmação antes de: criar contas, mexer em cobrança, apagar dados, enviar algo às lojas, mudar a identidade visual.
- Testar antes de commitar (sintaxe JS, Playwright em tamanho de celular) e dizer com honestidade o que não foi testado.
- Commits em português, claros.

## O que falta para a V1
1. Mais lugares (meta ~60 na parte alta) com foto, coordenada e horário.
2. E-mail de confirmação do Supabase (limite de ~2/hora no plano grátis): desligar a confirmação ou ligar o Resend.
3. Lançamento pela **Google Play** com a **conta pessoal** "Beyond Design" (beyonddesign.empresa@gmail.com), decisão do Lucas em 13/12/2026; o D-U-N-S não é usado na Play. Regra da conta pessoal: antes de publicar para o público, teste fechado com pelo menos 12 testadores por 14 dias seguidos. Pendências da conta: identidade em análise, verificar acesso a um Android (app Play Console) e telefone. Mapa: MapLibre + OpenFreeMap (grátis, sem chave, desde 14/12/2026); a chave do Google não é mais usada no app.
4. Semear a comunidade com posts reais.
5. ilustrações finais das boas-vindas (prévia do link e página "Como instalar" já feitas).
6. Push notifications (precisa Firebase e conta Apple).
