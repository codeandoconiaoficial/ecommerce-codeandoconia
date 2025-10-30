# E-commerce Frontend

Frontend MVP para e-commerce con React, TypeScript, Material UI, Zustand y React Router.

## Stack Tecnológico

- React 18 + Vite
- TypeScript (strict mode)
- Material UI v5 + styled-components
- Zustand (estado global)
- React Router DOM v6+
- Jest + React Testing Library
- ESLint + Prettier

## Estructura del Proyecto

```
src/
 ├─ app/              → App, routes, providers
 ├─ theme/            → MUI theme configuration
 ├─ pages/            → Vistas principales
 ├─ shared-components/→ Componentes reutilizables
 ├─ components/       → Componentes específicos
 ├─ shared-hooks/     → Hooks reutilizables
 ├─ hooks/            → Hooks específicos
 ├─ stores/           → Zustand stores
 ├─ services/         → Servicios mock
 ├─ config/           → Configuraciones UI
 ├─ types/            → Tipos TypeScript
 ├─ utils/            → Helpers
 ├─ guards/           → Guards de rutas
 └─ tests/            → Tests unitarios
```

## Scripts

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint

# Type Check
npm run typecheck

# Tests
npm run test

# Coverage
npm run test:coverage
```

## Reglas de Desarrollo

- TypeScript estricto (sin `any` ni `unknown`)
- Máximo 100 líneas por archivo (excepto configs)
- Lógica separada en hooks `useXxx.ts`
- Configuraciones declarativas en `/config`
- Mobile-first design
- SEO + WCAG AA compliant
- Cobertura mínima 85%

## Estado Actual

- ✅ Estructura base
- ✅ Tipos TypeScript
- ✅ Stores Zustand
- ✅ Servicios mock
- ✅ Theme MUI
- ✅ Componentes base
- ✅ HomePage con lógica separada
- ⏳ Resto de páginas (en progreso)





