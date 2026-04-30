🚀 Sprint 1: Fundação e Ambiente
[x] Inicializar o projeto Next.js com as flags oficiais.

[x] Configurar o arquivo .env (baseado no .env.example).

[x] Rodar o npx prisma init e conectar ao Supabase (URL e Direct URL).

[x] Configurar o Sentry via Wizard para monitoramento de erros desde o dia 1.

[ ] Definir o Design System no tailwind.config.ts (cores hexa que definimos).

🔐 Sprint 2: Segurança e Estrutura de Dados
[x] Criar o schema.prisma com os modelos User (Admin), Order e Plan.

[x] Rodar npx prisma migrate dev para subir as tabelas pro Supabase.

[ ] Configurar o Auth.js (NextAuth v5) com o Provider de Credenciais (E-mail/Senha).

[ ] Criar o Middleware para bloquear qualquer acesso à pasta /admin sem login.

[ ] Configurar o Uploadthing para aceitar apenas imagens (comprovantes e banners).

🌐 Sprint 3: Front-End Público (Conversão e SEO)
[ ] Construir o Header com o CTA duplo (Área do Cliente e Assine Agora).

[ ] Desenvolver a Home Page:

Hero Section (Banner 1280x720).

Grid de Planos (Componente que puxa do banco via Server Component).

Seção de Diferenciais e Regiões atendidas.

[ ] Criar a página Empresas (B2B) com layout corporativo e formulário de orçamento.

[ ] Criar a página de FAQ com o destaque sobre IP Público/Fixo e Serviços Adicionais.

[ ] Implementar o Botão de WhatsApp Flutuante.

📝 Sprint 4: O Motor de Vendas (Formulários e Logic)
[ ] Criar o Wizard de Assinatura (Passo a passo):

Passo 1: Dados básicos (Zod validation).

Passo 2: Endereço (Integração com API ViaCEP).

Passo 3: Upload do comprovante via Uploadthing.

Passo 4: Agendamento e aceite de termos.

[ ] Desenvolver a Server Action createOrder para salvar tudo no Postgres de forma segura.

[ ] Criar a tela de "Sucesso" com o número do protocolo gerado.

📊 Sprint 5: Dashboard Administrativo (Gestão ISP)
[ ] Criar o Layout do Admin (Sidebar e Área de conteúdo).

[ ] Desenvolver a Tabela de Pedidos:

Filtros por status (Pendente, Agendado, etc).

Visualização de documentos enviados pelo cliente.

Botão para trocar o status (Fluxo estilo Sedex).

[ ] Criar o CRUD de Gestão de Planos (Adicionar/Remover planos com streaming).

[ ] Criar o módulo de Gestão de Banners para trocar as imagens da Home sem mexer no código.

🏁 Sprint 6: Performance, Testes e Launch
[ ] Revisar todos os componentes para garantir que são Server Components onde for possível.

[ ] Adicionar metadados (Title, Description, OpenGraph) em cada página para SEO.

[ ] Simular erros propositais para ver se o Sentry captura e o error.tsx exibe a mensagem correta.

[ ] Realizar o deploy na Vercel.

[ ] Rodar o Lighthouse e garantir nota +90 em Performance e Segurança.
