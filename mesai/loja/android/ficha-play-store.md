# Mesaí · Ficha da Google Play (rascunho para o Lucas revisar)

## Dados do app
- Nome do app (até 30): **Mesaí: onde comer em Maceió**
- Pacote: `com.mesaiapp.app`
- Categoria: **Comidas e bebidas**
- Tags sugeridas: Guias de restaurantes, Comida local
- Contato: beyonddesign.empresa@gmail.com
- Política de privacidade: https://lucastenoriodesign.github.io/mesai-app/privacidade.html
- Anúncios: **não contém**
- Preço: **gratuito**

## Descrição curta (até 80)
Restaurantes, lanchonetes e cafés para comer no local na parte alta de Maceió.

## Descrição completa (até 4000)
O Mesaí é o guia de onde comer bem, sentado à mesa, na parte alta de Maceió.

Não é delivery: é para você descobrir lugares, ir, sentar e aproveitar. Restaurantes, hamburguerias, pizzarias, lanchonetes, pastelarias, cafeterias, padarias e açaíterias da Cidade Universitária, Graciliano Ramos, Antares, Tabuleiro do Martins, Serraria, Santos Dumont, Eustáquio Gomes, Santa Lúcia e arredores.

O QUE VOCÊ ENCONTRA
• Lugares com endereço, horário de funcionamento e como chegar
• Filtro "Aberto agora" e "Perto de mim"
• Mapa com os lugares da região e a distância até cada um
• Chamar o lugar no WhatsApp com um toque
• Modo claro e escuro
• Busca por nome, tipo de comida ou rua
• Categorias: restaurante, hamburgueria, pizzaria, lanchonete, pastelaria, cafeteria e padaria, açaíteria
• "Surpreenda-me" para quando bater a dúvida de onde ir

COMUNIDADE
• Conte como foi sua refeição, dê dicas e elogios
• Veja o que a galera da parte alta anda falando dos lugares

SALVE E VÁ
• Salve seus lugares favoritos
• Abra a rota direto no seu app de mapas

Cada lugar no Mesaí é conferido antes de entrar no app. Conhece um lugar que deveria estar aqui? Sugira pelo próprio app.

## Classificação indicativa (questionário IARC)
- Violência, sexo, linguagem, drogas: não
- Interação entre usuários: **sim** (comentários na comunidade, com filtro automático de palavras)
- Compartilha localização com outros usuários: não
- Compras digitais: não (enquanto não houver cobrança pela Play)

## Segurança dos dados (formulário Data safety)
Dados coletados (todos criptografados em trânsito; usuário pode pedir exclusão; exclusão de conta dentro do app em Perfil):
| Dado | Coletado | Compartilhado | Finalidade | Obrigatório |
|---|---|---|---|---|
| E-mail | sim | não | Gerenciamento da conta | Opcional (só para quem cria conta) |
| Nome / apelido | sim | não | Conta, comunidade | Opcional |
| Foto de perfil | sim | não | Conta, comunidade | Opcional |
| Comentários (conteúdo gerado pelo usuário) | sim | não | Funcionalidade do app | Opcional |
| Localização | **não coletada**: usada só no aparelho para "Perto de mim" (native.js), não vai ao servidor | não | — | — |
| Check-ins, salvos, denúncias e bloqueios (atividade no app) | sim | não | Funcionalidade do app | Opcional |
| Diagnóstico / dados técnicos do aparelho (IP, tipo de navegador) | sim, pelo mapa do OpenFreeMap (imagens do mapa), que recebe o IP para entregar o mapa | não (o OpenFreeMap atua como prestador de serviço) | Funcionalidade do app (mostrar o mapa) | Sim, ao abrir um mapa |
| Interações no app, histórico de buscas no app e identificador do aparelho (métricas anônimas: lugares vistos, "Como chegar", "Ligar", categorias, telas, termos buscados) | sim | não | Análise (Analytics) | Sim, automático |

- Fotos de perfil podem ser tiradas com a câmera (permissão CAMERA): a foto só sai do aparelho se a pessoa enviar como foto de perfil.

- Link de exclusão de conta exigido pela Play: https://lucastenoriodesign.github.io/mesai-app/excluir-conta.html (feito).

## Acesso ao app (Play Console › Conteúdo do app › Acesso ao app)
- Marcar "Todas ou algumas funcionalidades estão restritas" e informar a conta de teste do revisor (e-mail e senha ficam só no Mac, em Documentos/mesai-chaves/conta-revisor-google.txt; nunca no repositório).
- Instrução para o revisor: "Abra o app, toque em Perfil › Entrar e use a conta de teste. Sem conta, o app pode ser usado como visitante."

## Imagens (nesta pasta)
- `icone-512.png` — ícone 512×512
- `destaque-1024x500.png` — imagem de destaque
- `capturas/` — 6 capturas 1080×1920 do design de 13/12/2026 (boas-vindas, início, buscar, lugar, filtros, comunidade)
- Atenção: as capturas mostram fotos dos lugares. Confirme que tem permissão de usar essas fotos também na loja; se não, refaço as capturas com telas sem foto.

## Antes de enviar
- [ ] Conta do Play Console como empresa (Lucas)
- [ ] Chave de assinatura (`mesai-release.jks` + senha) para gerar o .aab
- [x] Tela de Oferta e Planos escondida na versão das lojas (`native/scripts/copy-web.js` troca `planos: true` por `false` em www). Decisão do Lucas em 14/12/2026; volta quando houver cobrança pela Play.
- [ ] Página pública de exclusão de conta
