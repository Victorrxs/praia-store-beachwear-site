# 🏖️ Corais Maritimus - E-commerce de Moda Praia

> Site moderno e responsivo para e-commerce de moda praia, com sistema de carrinho e integração WhatsApp.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📋 Índice

- [Sobre](#sobre)
- [Demonstração](#demonstração)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Uso](#uso)
- [Sistema de SKU](#sistema-de-sku)
- [Design System](#design-system)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

## 🎯 Sobre

O **Corais Maritimus** é uma aplicação web completa para e-commerce de moda praia, desenvolvida com foco em:
- **Performance**: Carregamento rápido e otimizado
- **Responsividade**: Adaptável a todos os dispositivos
- **UX**: Interface elegante e intuitiva
- **Conversão**: Integração direta com WhatsApp para finalização de compras

## ✨ Demonstração

### Desktop
- Layout limpo com hero responsivo
- Carrossel de produtos com animações suaves
- Carrinho lateral com efeitos visuais

### Mobile
- Menu hambúrguer animado
- Grid otimizado para telas pequenas
- Touch-friendly interface

## 🚀 Funcionalidades

### Core
- ✅ Catálogo de produtos com múltiplas categorias (Biquínis, Maiôs, Vestidos, Infantil)
- ✅ Sistema de carrinho de compras com localStorage
- ✅ Integração com WhatsApp para checkout
- ✅ Sistema de SKU profissional para gerenciamento de produtos
- ✅ Animações de adicionar ao carrinho

### Design
- ✅ Design System com tokens CSS customizados
- ✅ Responsividade completa (mobile-first)
- ✅ Animações e transições suaves
- ✅ Hover effects e micro-interações

### Técnico
- ✅ Vite para build e desenvolvimento
- ✅ TypeScript para type safety
- ✅ Tailwind CSS para estilização
- ✅ Lucide Icons para ícones SVG

## 🛠️ Tecnologias

### Frontend
- **Vite** - Build tool e dev server
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide Icons** - Biblioteca de ícones SVG

### Ferramentas
- **Python** - Scripts de automação (geração de SKUs)
- **Node.js** - Ambiente de execução

## 📁 Estrutura do Projeto

```
corais-maritimus/
├── assets/
│   └── images/             # Imagens organizadas por categoria
│       ├── categories/     # Banners de categorias
│       ├── fashion-film/   # Mídia de campanha
│       ├── hero/           # Imagens do banner principal
│       ├── lancamentos/    # Produtos em destaque
│       ├── lifestyle/      # Fotos de estilo de vida
│       └── products/       # Imagens de produtos
│           ├── bikinis/
│           ├── maios/
│           └── vestidos/
├── docs/                   # Documentação adicional
│   ├── SKU_GUIDE.md
│   ├── README_SKU.md
│   ├── SKU_TABLE.md
│   ├── RELATORIO_DESIGN_SYSTEM.md
│   ├── RESPONSIVIDADE_IMPLEMENTADA.md
│   └── WHATSAPP_SKU_INTEGRATION.md
├── scripts/                # Scripts utilitários
│   ├── generate_skus.py   # Gerador de SKUs
│   └── view_skus.py       # Visualizador de SKUs
├── index.html             # Página principal
├── biquinis.html          # Página de biquínis
├── maios.html             # Página de maiôs
├── vestidos.html          # Página de vestidos
├── infantil.html          # Página infantil
├── script.js              # Lógica principal
├── index.css              # Estilos globais
├── cart-animation.js      # Animações do carrinho
├── package.json           # Dependências do projeto
├── vite.config.ts         # Configuração do Vite
├── tailwind.config.js     # Configuração do Tailwind
├── tsconfig.json          # Configuração do TypeScript
├── .gitignore             # Arquivos ignorados pelo Git
├── .env.example           # Exemplo de variáveis de ambiente
└── README.md              # Este arquivo
```

## ⚙️ Instalação

### Pré-requisitos
- Node.js (v18 ou superior)
- npm ou yarn
- Python 3.x (para scripts de SKU)

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/corais-maritimus.git
cd corais-maritimus
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente (opcional)**
```bash
cp .env.example .env
# Edite o .env com suas configurações se necessário
```

4. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

5. **Acesse no navegador**
```
http://localhost:3000
```

## 🎮 Uso

### Desenvolvimento
```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Cria build de produção
npm run preview  # Preview do build de produção
```
scripts/generate_skus.py

# Visualizar SKUs de forma interativa
python scripts/to inclui um sistema completo de SKU para gerenciamento de produtos:

```bash
# Gerar SKUs para todos os produtos
python generate_skus.py

# Visualizar SKUs de forma interativa
python view_skus.py
```

#### Estrutura de SKU
- **BIQ-001** a **BIQ-046**: Biquínis adulto
- **MAI-001** a **MAI-029**: Maiôs adulto
- **SDB-001** a **SDB-009**: Saídas de banho
- **INF-BIQ-001** a **INF-BIQ-011**: Biquínis infantil
- **INF-MAI-001** a **INF-MAI-011**: Maiôs infantil
- **INF-UV-001** a **INF-UV-011**: Proteção UV infantil

**Total**: 117 produtos catalogados

### Integração WhatsApp

O sistema converte automaticamente os produtos do carrinho em uma mensagem formatada para WhatsApp:

```javascript
// Exemplo de mensagem gerada:
Olá! Gostaria de fazer o seguinte pedido:

- BIQUÍNI CORTININHA [Código: BIQ-001] (2x)
- MAIÔ ELEGANTE [Código: MAI-008] (1x)

📦 Total de itens: 3
🏷️ Produtos: 2
```

**Configuração**: O número do WhatsApp está em `script.js` na constante `WHATSAPP_NUMBER`.

## 🎨 Design System

O projeto utiliza um Design System baseado em CSS Custom Properties:

### Cores
```css
--primary: #FF8C00          /* Laranja principal */
--bege-claro: #E8CEAA       /* Bege suave */
--cinza-grafite: #2C2C2D    /* Cinza escuro */
--verde-claro: #EAF3EA      /* Verde menta */
--cinza-areia: #A19D91      /* Cinza neutro */
```

### Sombras
```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.08)
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12)
```

### Transições
```css
--transition: 0.3s ease
--transition-fast: 0.15s ease
```

Para mais detalhes, consulte [RELATORIO_DESIGN_SYSTEM.md](docs/RELATORIO_DESIGN_SYSTEM.md).

## 📱 Responsividade

Breakpoints implementados:
- **Mobile Small**: < 480px
- **Mobile**: 481px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1199px
- **Desktop Large**: ≥ 1200px

Veja mais em [RESPONSIVIDADE_IMPLEMENTADA.md](docs/RESPONSIVIDADE_IMPLEMENTADA.md).

## 📚 Documentação

### Guias Disponíveis
- [SKU_GUIDE.md](docs/SKU_GUIDE.md) - Sistema completo de SKU
- [README_SKU.md](docs/README_SKU.md) - Guia rápido de SKU
- [RELATORIO_DESIGN_SYSTEM.md](docs/RELATORIO_DESIGN_SYSTEM.md) - Design tokens
- [RESPONSIVIDADE_IMPLEMENTADA.md](docs/RESPONSIVIDADE_IMPLEMENTADA.md) - Sistema responsivo
- [WHATSAPP_SKU_INTEGRATION.md](docs/WHATSAPP_SKU_INTEGRATION.md) - Integração WhatsApp

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add: nova feature incrível'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Commit
- `Add:` - Nova funcionalidade
- `Fix:` - Correção de bug
- `Update:` - Atualização de código existente
- `Docs:` - Apenas documentação
- `Style:` - Formatação, sem mudança de código
- `Refactor:` - Refatoração de código

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🙏 Agradecimentos

- Tailwind CSS pela framework CSS incrível
- Lucide Icons pelos ícones SVG
- Vite pela ferramenta de build rápida
- Comunidade open source

---

<div align="center">
Desenvolvido com ❤️ para Corais Maritimus
</div>
