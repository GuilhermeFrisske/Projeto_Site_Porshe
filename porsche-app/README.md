# Porsche Experience — nova aplicação

Aplicação independente em React, TypeScript, Vite e React Three Fiber.

## Executar localmente

Requisitos: Node.js 20.19+ ou 22.12+.

```bash
cd porsche-app
npm install
npm run dev
```

Para validar a versão de produção: `npm run build` e depois `npm run preview`.

## Estrutura

- `src/App.tsx`: página principal e cena 3D demonstrativa.
- `src/styles/`: estilos globais e da experiência.
- `public/models/`: local reservado para modelos `.glb` ou `.gltf`.

A cena atual usa geometria demonstrativa, não um modelo oficial da Porsche. Quando houver um modelo 3D autorizado, ele poderá ser carregado nessa cena.

## Preservação

O site HTML/CSS/JS original permanece na raiz do repositório. Esta aplicação fica isolada em `porsche-app/` e não substitui os arquivos antigos.