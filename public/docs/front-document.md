Documentação Front-End: Template ISP Corporativo Clean
1. Design System (Tokens visuais via Tailwind CSS)
A paleta "Corporativo Clean" transmite estabilidade, confiança e clareza, elementos vitais para quem vende conectividade.

Paleta de Cores (Configuração no tailwind.config.ts)
Background Principal: #FAFAFA (Um branco levemente off-white para não cansar a vista).

Superfícies (Cards, Modais): #FFFFFF (Branco puro, gerando contraste com o fundo).

Cor Primária (Ações principais, CTA): #0056B3 (Azul Real/Corporativo - transmite segurança).

Cor Secundária (Ações secundárias, Hover): #003D82 (Azul Marinho profundo).

Acentos e Ícones (Destaques): #00B4D8 (Azul Claro/Tech - para ícones de Wi-Fi, Fibra).

Texto Principal (Títulos): #1E293B (Slate 800 - Quase preto, excelente legibilidade).

Texto Secundário (Parágrafos): #475569 (Slate 600 - Cinza médio).

Sucesso (Status Instalado): #10B981 (Emerald 500).

Atenção (Status Pendente): #F59E0B (Amber 500).

Tipografia
Fonte Primária: Inter (Importada nativamente via next/font/google). Usada em todo o projeto pela sua excelente legibilidade em telas pequenas e estilo altamente técnico/moderno.

Estilo de Componentes (UI)
Bordas: rounded-lg (8px) para botões e rounded-xl (12px) para os cards de planos. Cantos levemente arredondados, fugindo do design "quadrado" obsoleto.

Sombras: shadow-sm para o header fixo, shadow-md para os cards de planos. Sombra leve e difusa.

2. Organização da Página Inicial (Home)
A Home é projetada como um funil de conversão rápido.

Header (Fixo no topo com fundo branco e shadow-sm):

Esquerda: Logo da Provedora.

Centro: Links de navegação (Para Você, Para Empresas, Cobertura, FAQ/Ajuda).

Direita: Botão "Área do Cliente" (Secundário, variant="outline") e o CTA "Assine Agora" (Primário, azul #0056B3).

Hero Section (O Banner Gerenciável):

Tamanho máximo visível de 1280x720 (aspect ratio 16:9 em telas grandes).

Texto sobreposto em branco com drop-shadow sutil. Subtítulo focando em "Fibra Óptica de Ponta a Ponta".

Seção de Planos (O Core do Negócio):

Fundo #F8FAFC. Título centralizado: "Escolha a velocidade ideal para você".

Grid de 3 ou 4 colunas (dependendo dos planos).

Cada Card de Plano terá: Velocidade em destaque (ex: 500 MEGA), preço, lista de benefícios com ícones de check verde, ícones de streaming (se houver), e um botão "Assinar este plano".

O plano "Mais Vendido" ganha uma borda azul primária e uma tag no topo.

Seção "Por que nós?" (Diferenciais):

Fundo branco. Grid com 4 ícones grandes na cor Azul Tech (#00B4D8).

Tópicos: Suporte Local 24h, Upload Simétrico, Roteador Wi-Fi 6 Incluso, Instalação Rápida.

Seção de Cobertura:

Um mapa interativo simples (ou imagem ilustrativa elegante) com um campo de input: "Digite seu CEP e verifique a disponibilidade".

Seção de Prova Social / Qualidade:

Gráfico minimalista mostrando 99.9% de Uptime.

Footer (Rodapé Corporativo):

Fundo escuro (#1E293B). Links úteis, CNPJ, Endereço físico, Contato, Políticas de Privacidade e Termos de Contrato.

Float Action Button (FAB):

Ícone do WhatsApp verde vibrante, fixo no canto inferior direito (fixed bottom-6 right-6), com pulso suave de animação.

3. Organização das Páginas Internas
Página Corporativa (Para Empresas / B2B)
Hero B2B: Imagem de servidores ou equipe corporativa em tons escuros.

Proposta de Valor: Foco em estabilidade. Textos sobre "SLA Garantido", "Link Dedicado" e "Atendimento Prioritário".

Cards de Soluções (Sem preços):

Link Dedicado: Para empresas que não podem parar.

Interligação de Matriz/Filial: Ponto a ponto LAN.

Call to Action Diferenciado: Formulário robusto de "Fale com um Consultor", pedindo CNPJ, Nome da Empresa e Demanda (Mega desejado).

Página de FAQ e Serviços Adicionais
Acordeão (Accordion) de Dúvidas: Componente interativo (do Shadcn UI) contendo as perguntas.

Destaque Técnico: Uma seção explicando a diferença entre a conexão padrão (CGNAT) e a necessidade de um IP Público Fixo para servidores locais, câmeras ou jogos específicos.

Cards de Upsell (Serviços Extras):

Roteador Mesh Adicional: "Amplie o sinal da sua casa. +R$ 29,90/mês."

IP Fixo Público: "Ideal para Gamers e Servidores. +R$ 49,90/mês."

Ambos os cards com botão "Adicionar ao meu plano".

Fluxo de Assinatura (Checkout On-Boarding Modal/Página)
Quando o cliente clica em "Assinar", não o jogamos para uma página feia, usamos um fluxo "Wizard" (passo a passo) limpo:

Passo 1 (Identificação): Nome Completo, CPF (com máscara automática), WhatsApp.

Passo 2 (Endereço): Input de CEP que preenche rua/bairro automaticamente via API do ViaCEP. Complemento obrigatório.

Passo 3 (Upload): Área de Drag & Drop limpa para arrastar a foto do Comprovante de Residência (integração visual com Uploadthing).

Passo 4 (Agendamento & Termos): Dropdown para escolher "Manhã" ou "Tarde", e a checkbox de aceite com um resumo do pedido final.

4. Dashboard Administrativo (Front-End)
A interface para a equipe técnica e de vendas da provedora deve parecer um software SaaS de alto nível.

Layout: Sidebar fixo na esquerda escuro (#1E293B), conteúdo principal na direita com fundo cinza clarinho (#FAFAFA).

Sidebar Links:

Painel (Visão geral de novos pedidos).

Pedidos (Tabela completa).

Planos (Gestão dos cards).

Banners (Upload e troca da home).

Blog (Postagens).

Tabela de Pedidos (A tela mais usada):

Tabela estilizada com paginação.

Colunas: Protocolo, Cliente, Bairro, Plano Escolhido, Status (com badges coloridas - Verde para Instalado, Laranja para Agendado).

Ao clicar na linha, abre um Slide-over (Painel lateral direito) mostrando o CPF, foto do comprovante e permitindo ao funcionário mudar o status ou adicionar anotações (ex: "Necessário 100m de cabo drop").

5. Estrutura de Pastas (Next.js App Router)
Uma arquitetura limpa garante que as customizações para cada cliente ISP sejam feitas rapidamente.

Plaintext
src/
├── app/
│   ├── (public)/                 # Rotas que o cliente final acessa
│   │   ├── page.tsx              # Home (Banners, Planos)
│   │   ├── empresas/page.tsx     # Página B2B
│   │   ├── faq/page.tsx          # FAQ e Serviços Extras
│   │   ├── checkout/page.tsx     # Fluxo de assinatura online
│   │   └── layout.tsx            # Header, Footer e WhatsApp flutuante
│   ├── admin/                    # Rotas protegidas (Dashboard)
│   │   ├── page.tsx              # Resumo de leads
│   │   ├── pedidos/page.tsx      # Tabela de status estilo Sedex
│   │   ├── planos/page.tsx       # CRUD de Planos
│   │   └── layout.tsx            # Sidebar de navegação do funcionário
│   └── login/page.tsx            # Acesso ao sistema
├── components/
│   ├── ui/                       # Componentes base Shadcn (Botões, Inputs, Modal)
│   ├── sections/                 # Partes grandes da Home (Hero, PlanGrid, Features)
│   ├── forms/                    # Lógica visual do React Hook Form + Máscaras
│   └── admin/                    # Componentes específicos do painel de controle
├── lib/
│   ├── prisma.ts                 # Instância do banco
│   └── utils.ts                  # Funções utilitárias do Tailwind (cn)
├── actions/                      # Server Actions (Mutations de dados)
└── schemas/                      # Zod Schemas para front e back