Documentação Técnica: ISP Web Platform (Template Corporativo)

1. Stack Tecnológica Oficial
   A combinação das tecnologias abaixo garante um sistema de ponta a ponta (Type-Safe), onde o front-end e o back-end compartilham os mesmos tipos de dados, eliminando erros comuns de integração.

Framework Principal: Next.js (App Router)

Linguagem: TypeScript (Strict mode ativado)

Estilização: Tailwind CSS + shadcn/ui (para componentes acessíveis e rápidos)

Banco de Dados: PostgreSQL hospedado no Supabase

ORM: Prisma

Autenticação: NextAuth.js (v5 / Auth.js)

Gerenciamento de Arquivos: Uploadthing

Validação de Dados: Zod + React Hook Form

Monitoramento e Logs: Sentry

Deploy Recomendado: Vercel (Front) + Supabase (DB)

2. Setup Inicial e Variáveis de Ambiente
   Para iniciar o projeto, o ambiente deve estar isolado e seguro. Nunca versione o arquivo .env.

Comandos de inicialização:

Bash
npx create-next-app@latest isp-template --typescript --tailwind --eslint --app
cd isp-template
npm install prisma @prisma/client @supabase/supabase-js next-auth uploadthing @uploadthing/react react-hook-form @hookform/resolvers zod @sentry/nextjs
Arquivo .env.example obrigatório:

Snippet de código

# Banco de Dados (Supabase + Prisma)

DATABASE_URL="postgres://[user]:[password]@db.[project].supabase.co:5432/postgres?pgbouncer=true"
DIRECT_URL="postgres://[user]:[password]@db.[project].supabase.co:5432/postgres"

# NextAuth

AUTH_SECRET="gerar-chave-via-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"

# Uploadthing

UPLOADTHING*SECRET="sk_live*..."
UPLOADTHING_APP_ID="..."

# Sentry

NEXT_PUBLIC_SENTRY_DSN="https://..."
SENTRY_AUTH_TOKEN="..." 3. Arquitetura de Segurança (Blindagem de Dados)
Como a provedora lidará com CPFs e comprovantes de residência, o vazamento de dados é inaceitável.

A. Proteção de Rotas (Middleware)
O arquivo middleware.ts na raiz do projeto deve interceptar todas as requisições. Somente usuários com a sessão válida e a Role correta podem acessar a pasta /app/admin.

TypeScript
// middleware.ts
import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
const isLoggedIn = !!req.auth;
const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");

if (isAdminRoute) {
if (!isLoggedIn) {
return NextResponse.redirect(new URL("/login", req.nextUrl));
}
// Verifica a Role (definida no Prisma e passada para a sessão do NextAuth)
if (req.auth.user.role !== "ADMIN" && req.auth.user.role !== "EMPLOYEE") {
return NextResponse.redirect(new URL("/unauthorized", req.nextUrl));
}
}
return NextResponse.next();
})

export const config = {
matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
B. Proteção de Arquivos (Uploadthing)
No arquivo core.ts do Uploadthing, configure o endpoint de comprovantes para ser estritamente bloqueado para leitura pública. Apenas o admin/funcionário pode visualizar o link final.

4. Modelagem de Banco de Dados (Prisma)
   A base de dados deve mapear os planos, os usuários (funcionários) e o fluxo do pedido estilo "Sedex".

Snippet de código
// schema.prisma

generator client {
provider = "prisma-client-js"
}

datasource db {
provider = "postgresql"
url = env("DATABASE_URL")
directUrl = env("DIRECT_URL")
}

enum Role {
ADMIN
EMPLOYEE
}

enum OrderStatus {
PENDENTE
EM_ANALISE
AGENDADO
TECNICO_EM_DESLOCAMENTO
CONCLUIDO
CANCELADO
}

model User {
id String @id @default(cuid())
name String
email String @unique
password String // Deve ser hasheada com bcryptjs
role Role @default(EMPLOYEE)
createdAt DateTime @default(now())
}

model Order {
id String @id @default(cuid())
protocolNumber String @unique @default(dbgenerated("nanoid(10)")) // Ex: TX-9824AB
customerName String
cpf String @unique
phone String
address String // Endereço completo + CEP
addressProofUrl String // URL do Uploadthing
planId String
plan Plan @relation(fields: [planId], references: [id])
preferredDate String // Ex: "Manhã", "Tarde", ou Data específica
status OrderStatus @default(PENDENTE)
technicalNotes String? // Para o funcionário colocar observações
installationDate DateTime? // Data cravada pelo funcionário
agreedToTerms Boolean @default(true)
ipAddress String? // Log de segurança da assinatura online
createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
}

model Plan {
id String @id @default(cuid())
name String
download Int
upload Int
price Float
isBusiness Boolean @default(false)
hasMesh Boolean @default(false)
hasStaticIp Boolean @default(false)
orders Order[]
} 5. Fluxo de Dados: Formulário -> Server Action
Para segurança máxima, não criaremos rotas de API tradicionais (/api/order). Usaremos Server Actions do Next.js. O código roda exclusivamente no servidor, impossibilitando que um usuário mal-intencionado veja a lógica ou as chamadas de banco no navegador.

Passo 1: Validação Rigorosa (Zod)
Crie um schema central. O CPF deve ser validado via Regex para garantir o formato correto.

TypeScript
// schemas/orderSchema.ts
import { z } from "zod";

export const orderSchema = z.object({
customerName: z.string().min(3, "Nome completo obrigatório."),
cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, "CPF Inválido."),
phone: z.string().min(11, "Telefone inválido."),
address: z.string().min(10, "Endereço completo obrigatório."),
planId: z.string().cuid(),
preferredDate: z.string(),
addressProofUrl: z.string().url("Comprovante obrigatório."),
agreedToTerms: z.literal(true, {
errorMap: () => ({ message: "Você deve aceitar os termos de contrato." }),
}),
});
Passo 2: A Server Action Segura
Esta função processa o pedido. Se o input não passar no Zod, ela barra antes de tocar no banco de dados.

TypeScript
// actions/createOrder.ts
"use server";

import { orderSchema } from "@/schemas/orderSchema";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import \* as Sentry from "@sentry/nextjs";

export async function createOrder(data: z.infer<typeof orderSchema>) {
// 1. Validação Backend
const validatedFields = orderSchema.safeParse(data);

if (!validatedFields.success) {
return { error: "Dados inválidos." };
}

// 2. Captura de IP para log do Termo de Aceite
const ip = headers().get("x-forwarded-for") || "IP desconhecido";

try {
// 3. Inserção no Banco
const order = await prisma.order.create({
data: {
...validatedFields.data,
ipAddress: ip,
},
});

    return { success: true, protocol: order.protocolNumber };

} catch (error) {
// 4. Reporte de falha crítica silenciosa
Sentry.captureException(error);
return { error: "Erro interno ao processar o pedido. Tente novamente." };
}
} 6. Monitoramento e Vigilância de Erros (Sentry)
O Sentry é fundamental. Se um cliente tentar assinar o plano e o Supabase estiver fora do ar, a provedora não pode perder essa venda sem saber o motivo.

Rode npx @sentry/wizard@latest -i nextjs. Isso configurará automaticamente os arquivos sentry.client.config.ts, sentry.server.config.ts e sentry.edge.config.ts.

Global Error Boundary: Modifique o app/error.tsx para apresentar uma UI limpa e registrar o erro.

TypeScript
// app/error.tsx
"use client";

import { useEffect } from "react";
import \* as Sentry from "@sentry/nextjs";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
useEffect(() => {
Sentry.captureException(error);
}, [error]);

return (
<div className="flex flex-col items-center justify-center min-h-screen">
<h2>Ocorreu um erro na nossa plataforma de assinaturas.</h2>
<p>Nossa equipe técnica já foi notificada.</p>
<button onClick={() => reset()} className="btn-primary">Tentar novamente</button>
</div>
);
} 7. Estratégias de Performance Extrema (SEO e Velocidade)
Para que o site institucional carregue em menos de 1 segundo (vital para converter leads de tráfego pago):

Componentes Estáticos: Toda a Home, FAQ e página da Empresa devem ser Server Components puros. Eles serão gerados no momento da build (next build) e distribuídos via CDN.

next/image Rigoroso: Todas as imagens da Home (Banners, Ícones) devem usar a tag <Image/> com priority no banner principal para melhorar o LCP (Largest Contentful Paint).

Fonte Otimizada: Use o next/font para carregar a fonte Inter nativamente, evitando requisições para o Google Fonts que travam a renderização da página.
