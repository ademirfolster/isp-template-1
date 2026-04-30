2. Comandos de Inicialização (Terminal)
Bora rodar os comandos para instalar a "tropa" de dependências que definimos:

Bash
# 1. Criar o projeto Next.js (responda 'Yes' para todas as opções padrão)
npx create-next-app@latest isp-template-premium --typescript --tailwind --eslint --app

# 2. Entrar na pasta
cd isp-template-premium

# 3. Instalar as dependências de Backend e Banco
npm install @prisma/client @supabase/supabase-js next-auth@beta

# 4. Instalar dependências de UI e Formulários
npm install uploadthing @uploadthing/react react-hook-form @hookform/resolvers zod lucide-react clsx tailwind-merge

# 5. Instalar Sentry (Isso abrirá um assistente no terminal, siga os passos)
npx @sentry/wizard@latest -i nextjs

# 6. Inicializar o Prisma
npx prisma init
3. Configuração Inicial do Prisma (schema.prisma)
Substitua o conteúdo do arquivo prisma/schema.prisma gerado pelo código que discutimos anteriormente. Ele é o coração da sua segurança de dados. Após colar o código lá, rode:

Bash
npx prisma generate
Isso vai criar a tipagem do TypeScript baseada no seu banco, assim o VS Code vai te avisar se você tentar escrever "CPF" errado, por exemplo.

4. Estrutura de Segurança de Pastas
Para manter os dados dos clientes blindados, organize as pastas assim desde o minuto zero:

src/lib: Crie um arquivo prisma.ts para evitar múltiplas conexões com o banco em desenvolvimento.

src/auth.ts: Configure aqui os seus "providers" (Login por e-mail/senha) e as "callbacks" para injetar a Role (Admin ou Funcionário) na sessão.

src/middleware.ts: O porteiro do seu site. Ele verifica se quem está tentando entrar em /admin tem o "crachá" certo.

5. Checklist de "Performance Total"
Para garantir que o site seja o mais rápido da região:

Imagens: Nunca use a tag <img> comum. Use sempre o Image do next/image. Ele vai converter os banners do seu cliente para WebP automaticamente.

Fontes: No arquivo layout.tsx, use o next/font/google para carregar a fonte Inter. Isso evita o "pulo" de layout (CLS) quando a página carrega.

Server Components: Por padrão, tudo no Next.js App Router é Server Component. Só use 'use client' em formulários ou botões de interação (como o menu mobile ou o modal de assinar).

Dica técnica: Já que voc