# KINGSLITYC - Projeto Fullstack Node.js & React

Plataforma Web e Servidor API Node.js para a **KINGSLITYC** (Desenvolvimento de Sistemas Robustos Sob Encomenda, Customizações de Rotinas TOTVS Protheus e Produção/Manutenção de Hardware).

---

## 🛠️ Arquitetura do Projeto Node.js

- **Backend Node.js / Express**: `server.js` (API REST e Servidor de arquivos estáticos)
- **Frontend React / TypeScript**: `src/` (Vite, Lucide Icons, identidade oficial esmeralda e grafite)
- **Design system**: tokens oficiais em `src/styles/brand.css`, base em `theme.css` e estilos de navegação, cenas, soluções e contato em arquivos próprios.

---

## 🚀 Como Executar o Projeto

### 1. Instalar as Dependências do Node.js
```bash
npm install
```

### 2. Modo Desenvolvimento (Vite Frontend + Hot Reload)
```bash
npm run dev
```

### 3. Modo Servidor Node.js API (Backend Express)
```bash
npm start
```
O servidor backend responderá em `http://localhost:3000/api/health`.

### 4. Build de Produção
```bash
npm run build
```
Gera os arquivos otimizados na pasta `dist/` para servir pelo Node.js.

---

## 🌐 Endpoints da API Node.js

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/health` | Status e saúde do servidor Node.js |
| `POST` | `/api/contact` | Recebe mensagens de contato técnico |

---

## 🎨 Cores e Identidade Visual

Fonte oficial: `../KINGSLITYC_Brand_Kit_v1/LEIA-ME.md`. Os tokens originais estão em `src/styles/brand.css`; `theme.css` os aplica à estrutura existente.

- **Grafite**: `#111827`.
- **Esmeralda**: `#10B981`; verde escuro: `#059669`.
- **Superfícies**: `#FFFFFF`, `#F8FAFC`; bordas: `#E5E7EB`.
- **Tipografia**: Manrope nos títulos e Inter nos textos e controles, carregadas com `display=swap`.
- **Texto de destaque**: `--text-accent` usa verde mais escuro (`#047857`) para manter contraste em textos pequenos.
- **Logotipo**: SVG vetorial oficial em `public/brand/logo.svg`; símbolo em `public/brand/symbol.svg`.
- **Ícones do navegador**: arquivos oficiais do kit, com manifest.

As cinco rotas, os seis projetos descritos e a integração de contato foram preservados. As representações de arquitetura são SVGs conceituais, identificados como ilustrações; não são capturas de produtos.

## Revisão visual premium

- A homepage apresenta uma composição ampla, narrativa editorial, apresentações distintas de soluções e portfólio com detalhes expansíveis.
- Cada página interna tem direção própria; o contato prioriza o formulário no celular.
- Scroll nativo, conteúdo visível por padrão, suporte a movimento reduzido e metadados por rota.
- Capturas atuais e comparação anterior: `../revisao-visual/2026-11-19-premium/index.html`.
- Verificação de tipos: `node node_modules/typescript/bin/tsc --noEmit --jsx react-jsx --moduleResolution bundler --module esnext --target es2020 --lib "dom,es2020" --esModuleInterop --skipLibCheck src/main.tsx`.
- Não há scripts de lint ou testes automatizados definidos no pacote.
