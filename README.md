# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Getting started

Prerequisites:
- Node.js (LTS, e.g. 18+)
- Git
- (Optional) yarn or pnpm

Clone and run locally:

```powershell
# clone repo (replace with your repo URL)
git clone https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
cd react-app

# install dependencies (use npm / yarn / pnpm)
npm install
# or
# yarn
# or
# pnpm install

# start dev server (Vite)
npm run dev
# build for production
npm run build
# preview production build locally
npm run preview
```

Notes:
- If the project uses environment variables, copy `.env.example` to `.env` and update values before running.
- If you see Tailwind/CSS issues, restart the dev server after changing tailwind.config.js.
- For Windows PowerShell run the commands above in the project folder (e.g., open VS Code terminal).
