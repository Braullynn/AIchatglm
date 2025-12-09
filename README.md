# Anime Chat IA

Um projeto de chat interativo com personagens femininas de anime usando inteligência artificial. Construído com Next.js 15, TypeScript, Tailwind CSS e shadcn/ui.

## 🌟 Funcionalidades

- **Chat Interativo**: Converse com personagens de anime femininas
- **Múltiplos Personagens**: Escolha entre diferentes personagens com personalidades únicas
- **Tema Diurno/Noturno**: Interface com suporte a modo claro e escuro
- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **Animações**: Interface fluida com animações suaves
- **Respostas em Tempo Real**: Integração com IA para respostas rápidas

## 🎭 Personagens Disponíveis

- **Sakura** 🌸: Uma doce e gentil garota anime que adora ajudar os outros
- **Yuki** ❄️: Uma inteligente e misteriosa estudante com poderes especiais
- **Hikari** ⚡: Uma energética e alegre guerreira que protege seus amigos
- **Mizuki** 🌙: Uma elegante e sofisticada artista com um coração gentil

## 🚀 Configuração

### Pré-requisitos

- Node.js 18 ou superior
- NPM ou Yarn
- Chave de API do Google Gemini AI

### Instalação

1. Clone o repositório:
```bash
git clone <repositorio>
cd anime-chat-ia
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env.local
```

4. **IMPORTANTE**: Configure sua chave de API do Google:
   - Acesse https://ai.google.dev/ para obter sua chave de API
   - Abra o arquivo `.env.local`
   - Substitua `sua-chave-api-aqui` pela sua chave de API real:
   ```
   GOOGLE_API_KEY=sua-chave-de-api-real-aqui
   ```

5. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

6. Abra http://localhost:3000 no seu navegador

## 🛠️ Tecnologias Utilizadas

- **Framework**: Next.js 15 com App Router
- **Linguagem**: TypeScript 5
- **Estilização**: Tailwind CSS 4
- **Componentes**: shadcn/ui
- **Temas**: next-themes
- **IA**: z-ai-web-dev-sdk com Google Gemini AI
- **Banco de Dados**: Prisma ORM (SQLite)
- **Estado**: Zustand e TanStack Query

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API para processamento do chat
│   ├── layout.tsx           # Layout principal com ThemeProvider
│   ├── page.tsx             # Página principal
│   └── globals.css          # Estilos globais
├── components/
│   ├── ui/                  # Componentes shadcn/ui
│   └── ChatInterface.tsx    # Componente principal do chat
└── lib/
    ├── utils.ts             # Utilitários
    ├── db.ts                # Configuração do banco
    └── socket.ts            # Configuração do WebSocket
```

## 🎨 Personalização

### Adicionar Novos Personagens

Para adicionar novos personagens, edite o arquivo `src/components/ChatInterface.tsx` e adicione novos objetos ao array `characters`:

```typescript
const characters: Character[] = [
  // ... personagens existentes
  {
    id: 'novo-personagem',
    name: 'Nome do Personagem',
    description: 'Descrição do personagem',
    avatar: '🎭',
    personality: 'características, personalidade, traços',
    color: 'bg-cor-100 text-cor-800 dark:bg-cor-900 dark:text-cor-200'
  }
]
```

### Personalizar Cores e Temas

As cores podem ser personalizadas no arquivo `src/app/globals.css` nas seções `:root` (modo claro) e `.dark` (modo escuro).

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Compila a aplicação para produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa a verificação de código
- `npm run db:push` - Atualiza o schema do banco de dados

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, sinta-se à vontade para abrir uma issue ou enviar um pull request.

## 📝 Licença

Este projeto está sob a licença MIT.

## 🚨 Nota Importante

Este projeto é uma demonstração e foi criado para fins educacionais. As respostas da IA são geradas por um modelo de linguagem e podem não refletir opiniões ou fatos reais. Use com responsabilidade.