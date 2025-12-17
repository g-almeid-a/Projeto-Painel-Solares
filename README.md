
# My App (React + TypeScript + Chakra UI)

Projeto de exemplo com **React**, **TypeScript**, **Chakra UI** e **Vite**, organizado em componentes reutilizáveis e páginas com **React Router**. O formulário de login foi modularizado para um componente `Card`, e o `App.tsx` atua como ponto de montagem das rotas.

---

## ✨ Recursos

- ⚛️ React + TypeScript com Vite
- 🎨 Chakra UI para componentes de UI e theming
- 🔐 Campo de senha com **medidor de força** (`check-password-strength`)
- 🧩 Organização em **components** e **pages**
- 🛣️ Navegação com **react-router-dom**
- 🔧 Alias `@` configurado para `src/` (imports como `@/components/...`)
- 📦 CSS Modules para estilos escopados do componente (`Card.module.css`)

---

## 🚀 Como executar

### 1) Pré-requisitos
- Node.js 18+ (recomendado) e npm

### 2) Instalação
```bash
npm install
```

### 3) Desenvolvimento (hot reload)
```bash
npm run dev
```

### 4) Build de produção
```bash
npm run build
```

### 5) Pré-visualizar build
```bash
npm run preview
```

---

## ⚙️ Configuração de alias `@`

**`vite.config.ts`**
```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
```

**`tsconfig.json`**
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "strict": true,
    "noImplicitAny": true
  }
}
```

---

## 🧠 Principais dependências

- `react`, `react-dom`, `react-router-dom`
- `@chakra-ui/react`, `@chakra-ui/icons`
- `check-password-strength`
- `vite`, `typescript`

Instalação de router (se ainda não tiver):
```bash
npm install react-router-dom
```

---

## 🧩 Componentes e páginas

### `components/Card`
- **`Card.tsx`**: Componente de login contendo os campos de **email** e **senha** com validações, além do **PasswordStrengthMeter**.
- **`Card.module.css`**: Estilos escopados (container, login, title, buttonEnter, paragraph).
- **`types.ts`**: Tipos de props (`CardProps`).
- **`index.ts`**: Barrel export do componente.

### `components/ui`
- **`password-input.tsx`**: Exporta `PasswordInput` e `PasswordStrengthMeter`.
- **`provider.tsx`**: Provider do Chakra UI.

---

## 🎨 Estilos

- Estilos **globais** em `App.css` para `html, body, #root`.
- Estilos **escopados** do `Card` em `Card.module.css`.
- Alternativamente, é possível migrar classes `.container`, `.login`, etc. para props do Chakra (`Box`, `Flex`, `Stack`).

---

## 🧰 Dicas & Troubleshooting

- **Erro de alias `@`**: Se o Vite não resolver `@/components/...`, confira `vite.config.ts` e `tsconfig.json`. Em último caso, use caminho **relativo** (`../ui/password-input`).
- **CSS Modules no TypeScript**: Se aparecer `Cannot find module '*.module.css'`, crie `src/global.d.ts`:
  ```ts
  declare module '*.module.css';
  declare module '*.css';
  declare module '*.svg' {
    const src: string;
    export default src;
  }
  ```
- **noImplicitAny**: Tipar eventos do React, ex.: `React.ChangeEvent<HTMLInputElement>`.
- **Dependências faltando**: Rode `npm install` e reinicie o dev server; limpe `node_modules/.vite` se necessário.

---

## 🧪 Testes (opcional)

Sugestão de stack: `vitest` + `@testing-library/react` para testes de componentes.

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

Exemplo de teste (esqueleto):
```tsx
import { render, screen } from '@testing-library/react';
import { Card } from '@/components/Card';

test('renderiza título de Login', () => {
  render(<Card onEnter={() => {}} />);
  expect(screen.getByText(/Login/i)).toBeInTheDocument();
});
```

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja `LICENSE` (se aplicável).

---

## 👤 Autor

- Gabriel Almeida — Programador FullStack Jr.

