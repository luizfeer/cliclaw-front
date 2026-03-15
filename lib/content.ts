export type Lang = "en" | "pt";

export const content = {
  en: {
    nav: {
      features: "Features",
      install: "Install",
      demo: "Demo",
      commands: "Commands",
      github: "GitHub",
    },
    hero: {
      badge: "Open Source • MIT License",
      headline: "Control your AI agents",
      headlineSub: "from anywhere, via Telegram",
      description:
        "ClicLaw is a bridge that connects your CLI agents to Telegram. You don't need to install a heavy terminal app to give your PC or VPS superpowers — just carry them in your pocket.",
      ctaGithub: "View on GitHub",
      ctaNpm: "npm package",
      terminalLines: [
        "$ /new",
        "🟣 Claude session #1 opened",
        "> list all running processes",
        "⚙️ Processing...",
        "✅ Found 42 processes. Top by memory:",
        "  node (pid 1234) — 2.1 GB",
        "  python (pid 5678) — 890 MB",
      ],
    },
    features: {
      title: "Why ClicLaw?",
      subtitle: "Real CLI power in your pocket",
      items: [
        {
          icon: "🤖",
          title: "Real CLI, not API",
          desc: "Drives actual binaries on your server — no HTTP APIs, no token billing, just your subscription.",
        },
        {
          icon: "📱",
          title: "Mobile-first control",
          desc: "Control your VPS from anywhere via Telegram. Works on phone, tablet, or desktop.",
        },
        {
          icon: "🧵",
          title: "Per-session Forum Topics",
          desc: "Each thread = one AI session with full conversation memory. Organized, parallel, persistent.",
        },
        {
          icon: "🔐",
          title: "Permission modes",
          desc: "Choose auto (fast), session (confirm once), or ask (confirm every action). Full control.",
        },
        {
          icon: "💾",
          title: "Persistent sessions",
          desc: "Session IDs saved to disk. Context survives bot restarts and VPS reboots.",
        },
        {
          icon: "🌐",
          title: "Multi-agent support",
          desc: "🟣 Claude Code + 🟢 Codex today. More agents coming — OpenCode, Gemini CLI, and beyond.",
        },
      ],
    },
    install: {
      title: "Get started in minutes",
      subtitle: "Self-hosted on your VPS or local machine",
      tabs: {
        install: "1. Install",
        node: "2. Node + CLIs",
        configure: "3. Configure",
        start: "4. Start",
      },
      steps: {
        install: `# Install ClicLaw globally
npm install -g cliclaw`,
        node: `# Install Node.js 22 (Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
npm install -g pm2

# 🟣 Claude Code (requires claude.ai subscription)
npm install -g @anthropic-ai/claude-code
claude  # opens OAuth link

# 🟢 Codex (requires OpenAI/ChatGPT account)
npm install -g @openai/codex
codex login`,
        configure: `# Create and edit the .env file in an empty directory
nano .env

# Required variables:
TELEGRAM_BOT_TOKEN=   # from @BotFather → /newbot
FORUM_GROUP_ID=       # run /id inside your group

# Permission mode (pick one):
PERMISSION_MODE=auto     # runs without confirmation
# PERMISSION_MODE=session  # confirm once per /new session
# PERMISSION_MODE=ask      # confirm every AI action`,
        start: `# Development / test run
cliclaw

# Production — auto-restarts on crash and reboot
pm2 start cliclaw
pm2 save && pm2 startup

# Deploy to a fresh VPS (one liner)
npm install -g cliclaw pm2 && nano .env && pm2 start cliclaw && pm2 save`,
      },
      telegramSetup: {
        title: "Telegram Group Setup",
        steps: [
          "Create a Telegram group (or use an existing one)",
          "Enable Topics: Edit group → Topics → Enable",
          "Add your bot as admin with Manage Topics permission",
          "Send /id in the group — copy the Chat ID",
          "Paste it as FORUM_GROUP_ID in your .env",
        ],
      },
    },
    commands: {
      title: "Bot commands",
      subtitle: "Available in any Forum Topic",
      items: [
        { cmd: "/new", desc: "Open a new Claude session in a fresh topic" },
        { cmd: "/new codex", desc: "Open a Codex session instead" },
        { cmd: "/sessions", desc: "List all active sessions" },
        { cmd: "/clear", desc: "Clear current session history" },
        { cmd: "/status", desc: "Show bot status and detected CLIs" },
        { cmd: "/id", desc: "Show the current group/chat ID" },
        { cmd: "/help", desc: "Show available commands" },
      ],
    },
    demo: {
      title: "See it in action",
      subtitle: "A real conversation with Claude Code on a VPS",
    },
    cta: {
      title: "Ready to take control?",
      subtitle: "Self-hosted, open source, MIT licensed.",
      github: "Clone on GitHub",
      npm: "View on npm",
    },
    footer: {
      built: "Built by",
      license: "MIT License",
      npm: "npm",
    },
  },

  pt: {
    nav: {
      features: "Funcionalidades",
      install: "Instalar",
      demo: "Demo",
      commands: "Comandos",
      github: "GitHub",
    },
    hero: {
      badge: "Código Aberto • Licença MIT",
      headline: "Controle seus agentes de IA",
      headlineSub: "de qualquer lugar, pelo Telegram",
      description:
        "ClicLaw é uma ponte que configura seus agentes CLI para acesso pelo Telegram. Você não precisa instalar um terminal pesado para fazer seu PC ou VPS ganhar superpoderes acessíveis direto do seu bolso.",
      ctaGithub: "Ver no GitHub",
      ctaNpm: "Pacote npm",
      terminalLines: [
        "$ /nova",
        "🟣 Sessão Claude #1 aberta",
        "> liste todos os processos em execução",
        "⚙️ Processando...",
        "✅ 42 processos encontrados. Top por memória:",
        "  node (pid 1234) — 2,1 GB",
        "  python (pid 5678) — 890 MB",
      ],
    },
    features: {
      title: "Por que ClicLaw?",
      subtitle: "O poder real do CLI no seu bolso",
      items: [
        {
          icon: "🤖",
          title: "CLI real, não API",
          desc: "Executa os binários reais no seu servidor — sem APIs HTTP, sem cobrança por token, só sua assinatura.",
        },
        {
          icon: "📱",
          title: "Controle pelo celular",
          desc: "Controle seu VPS de qualquer lugar via Telegram. Funciona no celular, tablet ou computador.",
        },
        {
          icon: "🧵",
          title: "Tópicos por sessão",
          desc: "Cada thread = uma sessão de IA com memória completa. Organizado, paralelo e persistente.",
        },
        {
          icon: "🔐",
          title: "Modos de permissão",
          desc: "Escolha auto (rápido), session (confirma uma vez) ou ask (confirma cada ação). Controle total.",
        },
        {
          icon: "💾",
          title: "Sessões persistentes",
          desc: "IDs de sessão salvos em disco. O contexto sobrevive a reinicializações do bot e do VPS.",
        },
        {
          icon: "🌐",
          title: "Múltiplos agentes",
          desc: "🟣 Claude Code + 🟢 Codex hoje. Mais agentes chegando — OpenCode, Gemini CLI e outros.",
        },
      ],
    },
    install: {
      title: "Comece em minutos",
      subtitle: "Self-hosted no seu VPS ou máquina local",
      tabs: {
        install: "1. Instalar",
        node: "2. Node + CLIs",
        configure: "3. Configurar",
        start: "4. Iniciar",
      },
      steps: {
        install: `# Instale o ClicLaw globalmente pelo npm
npm install -g cliclaw`,
        node: `# Instale o Node.js 22 (Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
npm install -g pm2

# 🟣 Claude Code (requer assinatura claude.ai)
npm install -g @anthropic-ai/claude-code
claude  # abre link OAuth no navegador

# 🟢 Codex (requer conta OpenAI/ChatGPT)
npm install -g @openai/codex
codex login`,
        configure: `# Crie e edite o arquivo .env em um diretório vazio
nano .env

# Variáveis obrigatórias:
TELEGRAM_BOT_TOKEN=   # do @BotFather → /newbot
FORUM_GROUP_ID=       # rode /id dentro do seu grupo

# Modo de permissão (escolha um):
PERMISSION_MODE=auto     # executa sem confirmação
# PERMISSION_MODE=session  # confirma uma vez por sessão
# PERMISSION_MODE=ask      # confirma cada ação da IA`,
        start: `# Rodada de desenvolvimento / teste
cliclaw

# Produção — reinicia automaticamente em caso de falha
pm2 start cliclaw
pm2 save && pm2 startup

# Deploy em um VPS novo (uma linha)
npm install -g cliclaw pm2 && nano .env && pm2 start cliclaw && pm2 save`,
      },
      telegramSetup: {
        title: "Configuração do Grupo no Telegram",
        steps: [
          "Crie um grupo no Telegram (ou use um existente)",
          "Ative Tópicos: Editar grupo → Tópicos → Ativar",
          "Adicione seu bot como admin com permissão Gerenciar Tópicos",
          "Envie /id no grupo — copie o Chat ID",
          "Cole como FORUM_GROUP_ID no seu .env",
        ],
      },
    },
    commands: {
      title: "Comandos do bot",
      subtitle: "Disponíveis em qualquer Tópico do Fórum",
      items: [
        { cmd: "/nova", desc: "Abrir nova sessão Claude em um tópico novo" },
        { cmd: "/nova codex", desc: "Abrir sessão Codex em vez disso" },
        { cmd: "/sessoes", desc: "Listar todas as sessões ativas" },
        { cmd: "/limpar", desc: "Limpar histórico da sessão atual" },
        { cmd: "/status", desc: "Mostrar status do bot e CLIs detectadas" },
        { cmd: "/id", desc: "Mostrar o ID do grupo/chat atual" },
        { cmd: "/ajuda", desc: "Mostrar comandos disponíveis" },
      ],
    },
    demo: {
      title: "Veja em ação",
      subtitle: "Uma conversa real com Claude Code num VPS",
    },
    cta: {
      title: "Pronto para assumir o controle?",
      subtitle: "Self-hosted, código aberto, licença MIT.",
      github: "Clonar no GitHub",
      npm: "Ver no npm",
    },
    footer: {
      built: "Feito por",
      license: "Licença MIT",
      npm: "npm",
    },
  },
} as const;
