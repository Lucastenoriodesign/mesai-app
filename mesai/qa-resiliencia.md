# Mesaí: auditoria de resiliência (25 cenários)

Data: 12/12/2026. Método: **só leitura de código** (`mesai/v2`). Nenhum teste foi executado nesta rodada, nada foi alterado.
"Confirmado" = o defeito se vê direto no código; ainda precisa ser reproduzido antes de corrigir.

## Arquitetura real
- App web estático (HTML/CSS/JS puro), PWA com service worker "rede primeiro" (`sw.js`), empacotado com Capacitor para Android/iOS.
- Backend: Supabase via REST (`js/api.js`), RLS em todas as tabelas, triggers de moderação e anti-spam no servidor.
- Sessão: tokens do Supabase em `localStorage['mesai-session']` (`api.js:8,17`); renovação ao receber 401 (`api.js:32-34,42-46`). Timeout de 9 s em toda chamada `http()` (`api.js:26`).
- Dados locais: `load/store` em localStorage (`app.js:9-10`): perfil, salvos, sugestões, posts offline, teste grátis.
- Ações que escrevem no servidor: comentar, salvar, marcar ambiente, check-in, sugerir lugar, "sou o dono", trocar foto, excluir conta.
- **Não há pagamento real**: Mesaí+ é teste de 7 dias contado no aparelho (`app.js:418-421`). Não há vídeo no app.

## Resumo
| Prioridade | Cenário | Problema |
|---|---|---|
| **P1** | 11, 13 | Comentário que falha por rede fica **bloqueado por 1 hora** ("Você já enviou isso"), e a mensagem culpa as palavras |
| **P1** | 19 | Duas chamadas com token vencido ao mesmo tempo podem **deslogar** a pessoa |
| **P2** | 11 | Sugestão de lugar diz "enviada" mesmo quando o servidor falha |
| **P2** | 14 | Texto do comentário e do formulário do dono se perdem ao recarregar ou fechar |
| **P2** | 04 | Login por link do e-mail (recuperar senha) pode abrir fora do app instalado |
| **P3** | 03, 16, 18 | Troca de foto sem progresso e sem tempo limite |
| **P3** | 12 | Falta estado de carregamento em algumas ações |
| **P3** | 21 | Teste grátis pode ser reiniciado limpando os dados (só importa quando houver cobrança) |
| Bloqueio de cobrança | 01, 06–10 | Não se aplicam hoje; viram obrigatórios antes de cobrar |

## Os 25 cenários

### 01 Ligação no pagamento: **não aplicável**
Não existe checkout (`app.js:420`: "Assinatura real ainda não existe"). O botão "Começar 7 dias grátis" só registra o teste local.
**Antes de cobrar:** usar a compra dentro do app (Google Play Billing / Apple IAP); confirmar a compra no servidor (webhook da loja → tabela `subscriptions`); o app consulta o status ao voltar do segundo plano.

### 02 Bateria acaba ao salvar: **suspeito**
- **Evidência:** gravações locais são síncronas e imediatas (`app.js:10`), então salvos, perfil e sugestões sobrevivem. O que está sendo digitado (comentário `#postText`, formulário do dono `#donoForm`) não tem rascunho.
- **Impacto:** perde o texto digitado. Baixo, porque os textos são curtos (280 caracteres).
- **Correção:** ver 14.
- **Validação manual:** digitar um comentário, forçar o fechamento do app e reabrir.

### 03 Troca de app no upload: **suspeito**
- **Evidência:** `uploadAvatar` usa `fetch` direto, sem `AbortController` (`api.js:104-107`). No Android/iOS, o sistema pode congelar a WebView e a promessa nunca termina. O campo só é limpo no final (`app.js:281`).
- **Impacto:** nenhum aviso; a pessoa não sabe se trocou a foto. Não há dado corrompido: o caminho é fixo (`<id>/avatar.jpg` com `x-upsert`), então tentar de novo é seguro.
- **Causa:** não há tempo limite nem estado "enviando".
- **Correção:** timeout de 30 s, toast "Enviando foto…" e mensagem de erro com "Tentar de novo".
- **Regressão:** Playwright com `route` atrasando o storage em 40 s → espera a mensagem de erro.

### 04 Sair para copiar código: **suspeito (P2)**
- **Evidência:** não há código digitado. Recuperar senha manda um **link** (`api.js:57-59`) que volta para `location.origin + pathname` (`api.js:19`). No app instalado (Capacitor), o link abre no navegador, não no app. A tela de login não perde o que foi digitado ao trocar de app, porque nada recarrega.
- **Impacto:** quem usa o APK pede "esqueci a senha" e termina logado no navegador, não no app.
- **Correção:** deep link `com.mesaiapp.app://auth` cadastrado no Supabase (Redirect URLs) e tratado em `native.js`; ou trocar por código de 6 dígitos (OTP do Supabase), que também resolve o limite de e-mails.
- **Validação manual:** no APK, pedir recuperação e abrir o link do e-mail.

### 05 Bloqueio durante vídeo: **não aplicável**
O app não tem vídeo nem áudio.

### 06 Duplo clique no botão: **parcial**
- **Pagamento:** não aplicável.
- **Comentário:** o botão não é desativado (`app.js:392-393`), mas `spamOk` bloqueia um segundo envio em 30 s (`app.js:547`), e o servidor tem anti-spam. Resultado: ação única, **confirmado ok**.
- **Dono, login e exclusão de conta:** botão desativado durante o envio (`app.js:559`, `sync.js:100,113,144,190`). Ok.
- **Salvar e marcar:** o servidor ignora duplicados (`resolution=ignore-duplicates`, `api.js:113,116`). Ok.
- **Check-in:** não há chave de idempotência no POST (`api.js:111`); depende da trava do servidor (data do servidor, aplicada em 05/12). **Validação:** duplo toque rápido no check-in em conta de teste e conferir a tabela `checkins`.

### 07 Timeout após pagamento: **não aplicável** (sem cobrança). Ver 01.

### 08 Voltar durante checkout: **não aplicável** (sem cobrança). Ver 01.

### 09 Cartão recusado: **não aplicável**. No iPhone e no Android a cobrança tem que ser pela loja, que já trata recusa.

### 10 Confirmação de pedido: **não aplicável**. Antes de cobrar, o status do Mesaí+ tem que vir do servidor, não de `localStorage['mesai-plus']` (`app.js:421`).

### 11 Internet cai ao salvar: **confirmado (P1 para comentário, P2 para sugestão)**
- **Comentário:** `spamOk` grava o texto como "enviado" **antes** da chamada ao servidor (`app.js:550` antes de `393`).
  - **Passos:** modo avião, escrever um comentário, enviar → falha. Voltar a internet e enviar o mesmo texto → "Calma! Espere…" e, depois de 30 s, **"Você já enviou isso."** por 1 hora.
  - A mensagem de erro diz "Revise as palavras" (`app.js:393`), o que culpa a pessoa por uma queda de rede.
  - O texto é preservado no campo. Isso está ok.
  - **Correção:** gravar no `spamOk` só depois do sucesso, ou remover a entrada no `catch`. A mensagem deve distinguir rede (`!navigator.onLine` ou `TypeError`/`AbortError`) de recusa do servidor (`err.status` 400/403).
  - **Regressão:** Playwright `context.setOffline(true)` → enviar → `setOffline(false)` → enviar → esperar "Comentário publicado".
- **Sugestão:** `API.suggest(...).catch(function(){})` (`app.js:389`) engole o erro e mostra "Sugestão enviada. Obrigado!" (`app.js:391`). A cópia local fica, mas o servidor nunca recebe.
  - **Correção:** marcar a sugestão local como pendente e reenviar quando a conexão voltar (evento `online`), ou avisar "Salvamos aqui; enviamos quando a internet voltar".

### 12 Rede lenta: **suspeito (P3)**
- **Evidência:** timeout de 9 s em `http()` (`api.js:26`). Entrar e criar conta mostram "Aguarde…" com o botão travado. Comentário, check-in e marcar ambiente não mostram estado de carregamento.
- **Correção:** classe `busy` e botão desativado nessas ações. Skeleton da lista enquanto carrega os lugares do servidor (hoje mostra os dados locais primeiro, o que já é bom).
- **Validação:** Chrome DevTools → "Slow 3G", ou Playwright com `route` e atraso.

### 13 Reconexão: **confirmado (P1, mesma causa do 11)**
Não há fila de reenvio nem ouvinte do evento `online` (grep sem resultado). Ações que falharam offline se perdem (sugestão) ou ficam bloqueadas (comentário).
- **Correção:** pequena fila em localStorage só para sugestão e check-in, reenviada no evento `online`, com o ID gerado no cliente para o servidor ignorar duplicados.

### 14 Atualizar a página: **confirmado (P2)**
Nenhum rascunho para `#postText` nem `#donoForm`; recarregar perde o texto.
- **Correção:** salvar em `sessionStorage` a cada `input`, com no máximo 280/1000 caracteres, e limpar ao enviar com sucesso. **Não guardar** WhatsApp do dono, senha nem e-mail no rascunho: só os campos de texto livre.
- **Regressão:** digitar, `page.reload()`, conferir o texto restaurado.

### 15 Conflito de edição: **não aplicável na prática**
Cada pessoa só edita o próprio perfil (`profForm`) e os próprios comentários. O único conflito possível é a mesma conta em dois aparelhos editando o nome; vence a última gravação, o que é aceitável aqui.

### 16 Arquivo grande: **confirmado ok, com ressalva**
- **Evidência:** o cliente recusa acima de 2 MB com mensagem clara (`app.js:281`); o bucket também limita a 2 MB no servidor (travas de 05/12).
- **Ressalva:** fotos de celular costumam passar de 2 MB, então a pessoa é recusada com frequência.
- **Correção:** reduzir a foto no aparelho (canvas para 800 px, JPEG 0,85) antes de enviar.

### 17 Arquivo incompatível: **confirmado ok**
Valida o tipo no cliente (`app.js:281`) e o bucket só aceita imagem no servidor. HEIC do iPhone é recusado; a redução por canvas do item 16 também converte.

### 18 Upload interrompido: **suspeito (P3)**
- Não deixa registro órfão: o perfil só é atualizado depois que o arquivo sobe (`api.js:106-107`), e o caminho é sempre o mesmo.
- O problema é o mesmo do 03: falta timeout e aviso.

### 19 Sessão expirada: **confirmado (P1)**
- **Evidência:** `http()` chama `refresh()` em cada 401, sem trava (`api.js:32-34`). Ao abrir o app depois de mais de 1 hora, a sincronização dispara várias chamadas juntas (perfil, salvos, comentários, marcas). Cada uma recebe 401 e tenta renovar o token com o **mesmo** refresh token. O Supabase gira o token: a primeira renovação vale e as outras falham, e o `catch` executa `saveSession(null)` (`api.js:45`), **deslogando** a pessoa.
- Também não usa `expires_at` para renovar antes de vencer.
- **Impacto:** "o app me desloga sozinho". Atinge quem volta ao app no dia seguinte.
- **Correção:** guardar uma única promessa de renovação (`refreshing = refreshing || refresh()...finally(null)`) e renovar de forma preventiva quando faltar menos de 60 s para `expires_at`. Só deslogar se o servidor responder 400/401 à renovação, não em queda de rede.
- **Regressão:** Playwright com sessão de teste cujo `access_token` está vencido; `route` responde 401 a 4 chamadas paralelas → espera exatamente 1 chamada a `/token` e a pessoa continua logada.

### 20 Permissão negada: **suspeito**
- **Localização:** "Buscando você…" no mapa (`app.js:179`). É preciso conferir se o erro do `getCurrentPosition` restaura o botão e explica a alternativa (escolher o bairro).
- **Biometria:** `navigator.credentials` com tratamento de erro (`sync.js:246-252`).
- **Validação manual:** negar localização no navegador e tocar em "Perto de mim".

### 21 Primeiro acesso: **confirmado ok**
Abre as boas-vindas sem exigir conta; a conta só é pedida ao comentar, salvar na nuvem ou fazer check-in (decisão de 24/11). Um ponto P3: o teste grátis é contado pela data salva no aparelho (`app.js:418`). Limpar os dados reinicia os 7 dias. Não importa hoje, mas tem que ir para o servidor antes de cobrar.

### 22 Tela vazia: **confirmado ok**
Salvos vazio tem instrução e botão "Ver lugares" (`app.js:282`). A busca vazia tem dica e sugestão de palavras (rodada anterior). A comunidade sem posts ainda precisa ser conferida.

### 23 Erro de formulário: **parcial**
- **Login:** usa `required` e `minlength` do HTML (`app.js:199-200`), e a mensagem aparece numa linha só, não junto do campo.
- **Dono:** um 400 do servidor vira "Confira os campos e tente de novo" sem dizer qual campo (`app.js:561`). Os valores são mantidos, porque a folha não fecha.
- **Correção:** validar WhatsApp e nome no cliente com mensagem embaixo do campo, usando `aria-describedby`.

### 24 Teclado e tela pequena: **não testado**
A rodada anterior usou Playwright em 390×844. Falta testar com teclado virtual aberto (folhas inferiores com formulário longo, como o do dono) e com zoom de 200%.
- **Validação:** Playwright em 320×568 com `scrollIntoViewIfNeeded` no botão de enviar, mais um teste manual no Android com fonte grande.

### 25 Navegação acessível: **parcial**
- **Bom:** Escape fecha as folhas e Tab fica preso dentro da folha aberta (`app.js:379`); há 34 `aria-label`, `role="dialog"` e `aria-modal`, e o campo de comentário tem `<label class="sr">`.
- **Não testado:** leitor de tela (TalkBack/VoiceOver) e contraste do texto creme sobre vinho.
- **Validação:** `axe-core` via Playwright nas 5 telas principais, mais TalkBack manual.

## Plano de correção (aguardando sua aprovação)
1. **P1, cenário 19:** renovação de sessão única e preventiva.
2. **P1, cenários 11 e 13:** `spamOk` só registra depois do sucesso; mensagem separando rede de recusa.
3. **P2, cenário 11:** sugestão com status "pendente" e reenvio ao voltar a internet.
4. **P2, cenário 14:** rascunho em `sessionStorage` do comentário e dos textos livres do dono, sem dados de contato.
5. **P2, cenário 04:** deep link do app para a recuperação de senha, ou código OTP.
6. **P3, cenários 03, 16 e 18:** reduzir a foto no aparelho, timeout de 30 s e aviso "Enviando…".
7. **P3, cenários 12 e 23:** estados de carregamento e erros junto do campo.
8. **Antes de qualquer cobrança (01, 06–10, 21):** compra pela loja, status do Mesaí+ e do teste vindos do servidor, idempotência por ID de transação da loja.

Cada item ganha um teste em `tests/` (Playwright, com rede simulada e dados fictícios, sem tocar no Supabase de produção).

## Correções aplicadas (12/12/2026)
- 19: renovação de sessão única e preventiva; queda de rede não desloga (`js/api.js`).
- 11/13: falha desfaz o anti-spam (`spamUndo`), mensagem separa rede de recusa, botão "Publicar" fica ocupado; sugestão sem internet entra numa fila e é reenviada no evento `online` (`flushSug`).
- 02/14: rascunho em `sessionStorage` do comentário e dos campos livres do dono (horário e mensagem). Nome e WhatsApp não são guardados.
- 03/16/17/18: foto reduzida no aparelho (800 px, JPEG), aceita até 25 MB na origem, tempo limite de 30 s, aviso "Enviando foto…" e erros específicos.
- 20: aviso de localização negada oferece alternativa (escolher o bairro).
- 23: WhatsApp do dono validado no cliente, com erro junto do campo (`aria-invalid` e `aria-describedby`).
- Teste de regressão: `tests/resiliencia.js` (servidor simulado).
- Pendente: 04 (precisa de deep link cadastrado no Supabase e no Android); 12 (estado de carregamento no check-in e nas marcas); 24/25 (teste manual); cobrança (01, 06–10, 21) só quando houver pagamento.
