# BaitHack — Site (Vite + React + Tailwind)

Loja vitrine inspirada em Clash Royale, com grade de produtos, modal e carrinho simples.

## 🔧 Como rodar localmente
```bash
npm install
npm run dev
```
Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## 🧩 Tecnologias
- [Vite](https://vitejs.dev/)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📁 Estrutura
```text
baithack-site/
├─ index.html
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ package.json
└─ src/
   ├─ main.jsx
  ├─ App.jsx
   ├─ index.css
   └─ assets/
      └─ logo.png
```

## 🚀 Publicar no GitHub Pages (manual, sem Actions)
1. Crie um repositório no GitHub (ex.: `baithack`).
2. **Edite `vite.config.js`** e ajuste:  
   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/baithack/', // use o NOME do repositório aqui
   })
   ```
3. Faça o build e envie o conteúdo da pasta `dist/` para a branch `gh-pages`:
   ```bash
   npm run build
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/<seu-usuario>/<baithack>.git
   git push -u origin main

   # publica a pasta dist na branch gh-pages (uma vez)
   git subtree push --prefix dist origin gh-pages
   ```
4. No GitHub → *Settings* → *Pages* → **Build and deployment**:  
   - **Source**: *Deploy from a branch*  
   - **Branch**: `gh-pages` / `/ (root)`  
5. Acesse: `https://<seu-usuario>.github.io/<baithack>/`

> Dica: Para repúblicar após novas alterações, rode `npm run build` e repita o `git subtree push --prefix dist origin gh-pages`.

## 🛒 Observação sobre Carrinho/Checkout
O carrinho é ilustrativo (UI). Para pagamentos reais, integre Stripe/PayPal/Snipcart/Shopify.

---
Feito com ♥ para o projeto **BaitHack**.