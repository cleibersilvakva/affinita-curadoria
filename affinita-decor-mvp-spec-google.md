# Affinita Decor — Especificação de Produção (MVP) — Stack Google

## 1. Visão do Produto

O **Affinita Decor** é um web app B2C de simulação de decoração para mesas postas e eventos intimistas.

O usuário envia fotos de objetos que já possui e, opcionalmente, do espaço/mesa. A aplicação analisa os itens, preserva seus detalhes visuais e gera uma composição visual fiel, complementada por sugestões de produtos afiliados compatíveis com a estética da Affinita.

Esta versão da especificação foi ajustada para desenvolvimento e publicação no ecossistema **Google**, considerando uso de:
- **Google AI Studio** para prototipação de prompts e testes de geração
- **Google Antigravity** como ambiente agentic de desenvolvimento
- **Firebase + Google Cloud** para produção

---

## 2. Escopo da V1

### Público-alvo
- Consumidor final
- Modelo de negócio: **B2C**

### Casos de uso contemplados
- Mesa posta
- Decoração de pequenos eventos intimistas

### Resultado esperado
- Simulação **fiel**
- Saída em:
  - modo **fotorrealista**
  - modo **moodboard**

### Entradas do usuário
- Fotos de objetos
- Fotos de objetos + espaço

### Restrições e preferências já definidas
- Login social inicial: **Google**
- Instagram: **fora da V1**
- Antes do login: **2 simulações anônimas**
- Antes de mostrar o resultado final: **login obrigatório**
- Usuário logado no plano gratuito: **3 simulações**, valor parametrizável
- Monetização:
  - assinatura
  - compra avulsa de créditos
- Catálogo:
  - próprio
  - administrável
  - com foco em estética premium
- Lojas afiliadas:
  - Shopee
  - Mercado Livre
  - Amazon
- Faixa de preço:
  - aproximada
- Retenção de imagens e histórico de usuários logados:
  - **24 horas**
- Operação inicial:
  - **Brasil**
- Páginas legais na V1:
  - Termos de Uso
  - Política de Privacidade
- Exclusão de conta:
  - obrigatória na V1
- Prazo alvo:
  - **1 mês**

---

## 3. Arquitetura Recomendada — Google

## 3.1 Stack

### Desenvolvimento
- Google Antigravity
- Google AI Studio
- TypeScript
- Next.js
- Tailwind CSS

### Publicação / Hosting
- **Firebase App Hosting** para a aplicação web principal
- Alternativa tática:
  - Firebase Hosting + Cloud Run
- Domínio customizado via Firebase Hosting / App Hosting

### Backend
- Next.js Route Handlers para APIs leves
- Cloud Functions for Firebase ou Cloud Run para tarefas assíncronas
- Cloud Scheduler para rotinas programadas
- Cloud Tasks opcional para fila de processamento

### Auth
- Firebase Authentication
  - Google Sign-in
  - Anonymous Auth para experiência anônima inicial

### Banco / Dados
- Cloud Firestore para dados transacionais e operacionais do app
- Configurações em coleção dedicada
- Estruturas analíticas opcionais no BigQuery em fase futura

### Arquivos / Imagens
- Cloud Storage for Firebase
- Buckets separados para:
  - uploads temporários
  - resultados gerados
  - imagens do catálogo

### IA
- Google Gen AI SDK
- Gemini API / Vertex AI
- Camada própria de orquestração para desacoplar prompts e modelos

### Billing
- Stripe
- Webhooks via Cloud Functions ou Route Handlers protegidos

### Analytics
- Google Analytics 4
- Meta Pixel

---

## 3.2 Princípios da Arquitetura

1. **AI Studio não será o ambiente de produção**  
   Ele será usado para prototipação de prompts, testes e refinamento do comportamento do modelo.

2. **Antigravity não será o runtime de produção**  
   Ele será usado como ambiente de desenvolvimento e aceleração do build.

3. **Produção deve rodar em Firebase / Google Cloud**  
   O runtime do app, autenticação, storage, funções, cron e integração de IA devem estar em serviços publicáveis do Google.

4. **O app deve nascer desacoplado do modelo específico**  
   Modelos, versões e prompts devem ficar abstraídos em uma camada própria.

---

## 4. Justificativa da Stack Google

### Motivos principais
- alinhamento com o seu ambiente de desenvolvimento
- login Google nativo e simples
- boa integração com apps web em Next.js
- backend gerenciado
- storage integrado
- possibilidade de escalar gradualmente sem trocar de fornecedor principal

---

## 5. Fluxo Principal do Usuário

1. Usuário acessa a landing page ou o app.
2. Pode iniciar até **2 simulações anônimas**.
3. Faz upload de:
   - apenas objetos, ou
   - objetos + espaço
4. Seleciona:
   - estilo
   - ocasião
   - formato de saída:
     - fotorrealista
     - moodboard
5. O sistema processa a simulação.
6. Antes de revelar o resultado final, o sistema exige login com Google.
7. Após o login, o sistema:
   - revela a composição final
   - exibe sugestões de produtos afiliados
   - registra consumo de crédito
   - salva o histórico temporariamente
8. Ao exceder a franquia gratuita, o usuário recebe oferta de:
   - assinatura
   - compra avulsa de créditos

---

## 6. Regras de Negócio

## 6.1 Uso Gratuito

### Usuário anônimo
- 2 simulações por identidade técnica
- Controle por:
  - Firebase Anonymous Auth
  - cookie/local identifier complementar
  - rate limit por IP
  - device/session heuristics

### Usuário logado no plano gratuito
- 3 simulações gratuitas
- valor parametrizável em configuração

### Usuário pago
- mais volume
- mais estilos
- possibilidade de créditos avulsos

---

## 6.2 Login e Resultado

- O usuário pode iniciar a experiência sem login.
- O login é exigido **antes da exibição do resultado final**.
- O login da V1 será **Google Sign-in via Firebase Authentication**.
- Instagram não faz parte da V1.

---

## 6.3 Retenção e Privacidade

- uploads do usuário: até 24 horas
- resultados gerados: até 24 horas
- histórico do usuário logado: até 24 horas
- o usuário pode excluir conta e histórico
- operação inicial apenas no Brasil

---

## 6.4 Catálogo de Produtos

- O catálogo será **próprio**
- Produtos podem vir de:
  - Shopee
  - Mercado Livre
  - Amazon
- O sistema pode exibir:
  - produtos afiliados
  - referências não monetizadas
- O ranking deve priorizar:
  1. compatibilidade visual
  2. estética premium
  3. aderência a estilo
  4. aderência a ocasião
  5. categoria complementar
  6. faixa de preço aproximada

---

## 7. Modos de Simulação

## 7.1 Modo Fotorrealista
Objetivo:
- gerar imagem visualmente realista
- preservar os detalhes dos objetos do usuário
- reduzir liberdade criativa excessiva

Uso principal:
- objetos + espaço
- cenários de validação prática

## 7.2 Modo Moodboard
Objetivo:
- gerar composição editorial e inspiracional
- manter coerência com os objetos do usuário
- permitir apresentação mais conceitual

Uso principal:
- somente objetos
- inspiração premium

---

## 8. Requisitos de UX/UI

### Direção de interface
- visual editorial premium
- limpeza visual
- foco em sofisticação
- experiência mobile-first sem perder qualidade desktop

### Requisitos mínimos
- fluxo claro de upload
- estados de loading informativos
- mensagens de erro amigáveis
- feedback visual de progresso
- bloqueio elegante do resultado quando exigir login

### Estrutura de páginas
- Landing page
- App
- Login
- Pricing
- Dashboard do usuário
- Histórico
- Conta
- Admin
- Termos de Uso
- Política de Privacidade

---

## 9. Pipeline de IA

## 9.1 Objetivo
Gerar uma composição visual fiel, preservando os itens enviados pelo usuário e complementando a cena com produtos compatíveis.

## 9.2 Papéis dos serviços Google

### Google AI Studio
Usado para:
- prototipação de prompts
- testes rápidos
- exploração de instruções
- refinamento de formato de saída

### Gemini API / Vertex AI
Usado para:
- chamadas de produção
- integração do app com modelos
- versionamento operacional
- controle do backend

### Google Antigravity
Usado para:
- desenvolvimento assistido por agentes
- geração e manutenção do código
- iteração acelerada do projeto

---

## 9.3 Etapas do pipeline

### Etapa A — Normalização
- validar arquivos
- identificar tipo do asset:
  - objeto
  - espaço
- converter para formato otimizado
- redimensionar antes de enviar à IA
- armazenar em Cloud Storage

### Etapa B — Análise
Extrair atributos dos itens enviados:
- cor
- material
- padrão
- formato
- estilo percebido
- nível de formalidade
- itens principais da composição

### Etapa C — Matching com catálogo
- buscar candidatos no catálogo próprio
- aplicar ranking com foco em estética premium
- selecionar produtos complementares

### Etapa D — Construção de prompt estruturado
O prompt deve:
- preservar os detalhes dos objetos do usuário
- evitar alteração de padrões e materiais principais
- complementar a cena sem descaracterizar os itens enviados
- respeitar estilo, ocasião e modo de saída

### Etapa E — Geração
- gerar 1 imagem por simulação
- formatos:
  - fotorrealista
  - moodboard

### Etapa F — Pós-processamento
- gerar thumbnail
- gerar preview
- persistir resultado
- bloquear exibição até login, quando aplicável

---

## 9.4 Regras de performance e custo

### Processamento de entrada
Antes de enviar à API de IA:
- reduzir resolução de imagens HD
- limitar lado maior para 1600px a 1920px
- comprimir imagens
- remover metadados desnecessários

### Benefícios
- menor custo por chamada
- menor latência
- menor risco de timeout

### Saída
- usuário gratuito recebe imagem em qualidade controlada
- usuário pago pode receber versão com resolução superior

---

## 10. Modelo de Dados — Firestore

> Observação: Firestore é orientado a documentos. Os nomes abaixo representam coleções principais e subcoleções sugeridas.

## 10.1 Coleções principais

### `/users/{userId}`
- email
- fullName
- avatarUrl
- role (`user`, `admin`)
- createdAt
- planCode
- freeCreditsRemaining
- paidCreditsRemaining
- deletionRequestedAt nullable

### `/settings/{key}`
Exemplos:
- anonymous_free_limit
- logged_free_limit
- max_uploads_per_job
- storage_ttl_hours

### `/plans/{planId}`
- code
- name
- monthlyPriceCents
- monthlyCredits
- extraStylesEnabled
- active

### `/subscriptions/{subscriptionId}`
- userId
- stripeCustomerId
- stripeSubscriptionId
- planId
- status
- currentPeriodEnd

### `/anonymousSessions/{sessionId}`
- fingerprintHash
- simulationsUsed
- createdAt
- expiresAt

### `/generationJobs/{jobId}`
- userId nullable
- anonymousSessionId nullable
- status
- style
- occasion
- outputMode (`photoreal`, `moodboard`)
- inputScope (`objects_only`, `objects_and_space`)
- resultVisibilityLocked
- startedAt
- finishedAt
- errorCode
- errorMessageSafe

### `/generationJobs/{jobId}/assets/{assetId}`
- storagePath
- assetType (`object`, `space`)
- mimeType
- width
- height
- expiresAt

### `/generationJobs/{jobId}/result/current`
- imageStoragePath
- thumbnailStoragePath
- promptVersion
- modelVersion
- expiresAt

### `/catalogProducts/{productId}`
- source (`shopee`, `mercadolivre`, `amazon`)
- title
- description
- category
- styleTags
- occasionTags
- priceBandMin
- priceBandMax
- affiliateUrl
- imageUrl
- brand
- isActive
- curationScore
- premiumScore

### `/generationJobs/{jobId}/matches/{matchId}`
- productId
- matchReason
- displayOrder

### `/affiliateClicks/{clickId}`
- userId nullable
- jobId
- productId
- clickedAt

### `/creditLedger/{ledgerId}`
- userId
- eventType (`grant`, `debit`, `refund`, `bonus`, `purchase`)
- amount
- referenceType
- referenceId
- createdAt

### `/usageEvents/{eventId}`
- userId nullable
- anonymousSessionId nullable
- eventName
- payload
- createdAt

---

## 11. Cloud Storage

## 11.1 Buckets / Prefixos sugeridos
- `uploads-temp/`
- `results-temp/`
- `catalog/`

## 11.2 Regras
- uploads do usuário sempre privados
- resultados privados até o reveal autorizado
- assets expiram em 24h
- catálogo pode ter assets públicos controlados

---

## 12. Painel Administrativo

## 12.1 Objetivo
Permitir gestão do catálogo próprio da Affinita.

## 12.2 Funcionalidades da V1
- Login admin
- CRUD de produtos
- Upload de imagem do produto
- Edição de:
  - título
  - descrição
  - loja/origem
  - link afiliado
  - faixa de preço
  - categoria
  - tags de estilo
  - tags de ocasião
  - premium score
  - status ativo/inativo

## 12.3 Filtros mínimos
- por origem: Shopee, Mercado Livre, Amazon
- por ativo/inativo
- por estilo
- por ocasião

## 12.4 Fase posterior
- importação CSV em massa
- auditoria de links
- score automático por IA

---

## 13. Billing

## 13.1 Estratégia
O produto deve estar pronto para monetizar por:
- assinatura mensal
- créditos avulsos

## 13.2 Regras
- usuário free: limite configurável
- usuário pago: créditos mensais + recursos adicionais
- compra avulsa: adiciona saldo ao histórico de créditos

## 13.3 Recursos pagos sugeridos
- mais volume de simulações
- mais estilos
- potencialmente imagens em resolução superior

## 13.4 Integração
- Stripe Checkout
- Webhook em Cloud Functions ou endpoint seguro
- Atualização do plano e créditos no Firestore

---

## 14. Analytics

## 14.1 Ferramentas
- GA4
- Meta Pixel

## 14.2 Eventos principais
- landing_view
- upload_started
- simulation_started
- login_required
- login_success
- result_viewed
- affiliate_click
- pricing_viewed
- checkout_started
- subscription_purchased

## 14.3 KPIs principais
- taxa de início de upload
- taxa de conclusão da simulação
- taxa de conversão para login
- taxa de visualização de resultado
- CTR dos produtos sugeridos
- conversão free → paid

---

## 15. Rotas

## 15.1 Públicas
- `/`
- `/app`
- `/pricing`
- `/login`
- `/termos`
- `/privacidade`

## 15.2 Autenticadas
- `/dashboard`
- `/history`
- `/account`
- `/checkout/success`

## 15.3 Admin
- `/admin`
- `/admin/catalog`
- `/admin/catalog/new`
- `/admin/settings`
- `/admin/plans`
- `/admin/jobs`

## 15.4 API
- `/api/auth/google`
- `/api/simulations/start`
- `/api/simulations/[id]/status`
- `/api/simulations/[id]/reveal`
- `/api/catalog/search`
- `/api/admin/catalog/*`
- `/api/billing/checkout`
- `/api/billing/webhook`

---

## 16. Segurança

### Requisitos mínimos
- Firebase Security Rules
- validação de payloads
- sanitização de uploads
- rate limit por IP e sessão
- proteção contra abuso de uso gratuito
- separação de permissões admin
- erros amigáveis sem exposição de detalhes internos
- segredos em Secret Manager ou variáveis de ambiente seguras

---

## 17. Rotinas Operacionais

## 17.1 Limpeza automática
Usar Cloud Scheduler + função dedicada para:
- remover uploads expirados
- remover resultados expirados
- apagar registros temporários vencidos

## 17.2 Exclusão de conta
Ao excluir conta:
- remover dados do usuário em Firestore
- remover arquivos do usuário em Cloud Storage
- invalidar sessão
- preservar apenas o mínimo estritamente necessário para billing, se aplicável

---

## 18. Requisitos Não Funcionais

- código modular e legível
- responsivo
- loading states claros
- observabilidade básica
- fácil manutenção por time pequeno
- preparado para evolução futura sem refatoração estrutural crítica

---

## 19. Cronograma de Implementação

## Semana 1
- setup do projeto no ecossistema Google
- Next.js + Tailwind
- Firebase project
- Firebase Authentication
- estrutura inicial do Firestore
- Cloud Storage
- layout base
- páginas legais

## Semana 2
- fluxo de upload
- usuário anônimo com limite de 2 usos
- criação de jobs
- integração inicial com Gemini API / Vertex AI
- bloqueio de resultado antes do login
- reveal pós-login

## Semana 3
- painel admin de catálogo
- matching com catálogo próprio
- pricing page
- Stripe Checkout
- webhooks
- histórico de créditos
- analytics

## Semana 4
- rotina de expiração em 24h
- exclusão de conta
- hardening
- tratamento de erros
- estados de progresso
- testes
- publicação em Firebase App Hosting
- configuração de GA4 e Meta Pixel

---

## 20. Backlog Pós-V1

- refinamento conversacional
- múltiplas variações por geração
- importação CSV do catálogo
- cupons promocionais
- recomendações personalizadas por histórico
- programa de indicação
- CRM e automação de retenção
- compartilhamento social de composições
- comparação antes/depois

---

## 21. Critérios de Aceite do MVP

1. Usuário anônimo consegue iniciar e consumir até 2 simulações.
2. O sistema exige login com Google antes de revelar o resultado final.
3. Usuário logado no plano gratuito possui 3 créditos configuráveis.
4. Admin consegue cadastrar, editar e desativar produtos no catálogo.
5. O sistema sugere produtos compatíveis com estilo e ocasião a partir do catálogo próprio.
6. O sistema registra consumo de créditos por evento.
7. A assinatura ativa benefícios pagos corretamente.
8. O usuário consegue excluir sua conta.
9. Uploads e resultados expiram em até 24 horas.
10. O sistema publica eventos mínimos de analytics.

---

## 22. Escopo para o Dev

### Objetivo
Construir o MVP do Affinita Decor em produção com:
- Next.js
- Firebase App Hosting
- Firebase Authentication
- Cloud Firestore
- Cloud Storage
- Gemini API / Vertex AI
- Stripe
- login Google
- 2 simulações anônimas
- login obrigatório antes do resultado
- 3 simulações gratuitas configuráveis para usuários logados
- catálogo administrável
- retenção de 24h
- exclusão de conta
- GA4 e Meta Pixel

### Critérios técnicos
- usar TypeScript
- separar camada de UI, domínio e infraestrutura
- abstrair provedor de IA
- usar configuração parametrizável em banco
- garantir segurança básica
- garantir observabilidade mínima

---

## 23. Observações Finais

Esta especificação descreve a **versão de produção do MVP** no ecossistema Google.

### Papel de cada ferramenta
- **Google AI Studio:** prototipação e validação de prompts
- **Google Antigravity:** desenvolvimento do projeto
- **Firebase App Hosting / Google Cloud:** publicação e operação em produção

O foco principal da V1 é:
- simulação fiel
- catálogo premium
- conversão simples
- operação enxuta
