# Dulces Pétalos — CLAUDE.md

## Comandos de desarrollo

```bash
npm start          # arranca mock + dev en paralelo (recomendado)
npm run dev        # solo Vite (puerto 5173)
npm run mock       # solo json-server (puerto 3001)
npm test           # vitest run (CI, una sola pasada)
npx vitest         # modo watch
npm run build      # tsc + vite build
```

> El proxy de Vite redirige `/api/*` → `http://localhost:3001`. El mock debe estar corriendo para que la UI funcione.

---

## Arquitectura

El proyecto sigue **arquitectura hexagonal con vertical slicing**. Cada feature es un slice autónomo con sus propias capas.

```
src/
├── app/
│   └── App.tsx                    ← Composition root (único lugar donde se instancian dependencias)
├── products/                      ← Slice de dominio
│   ├── domain/                    ← Entidades y lógica pura (sin dependencias externas)
│   │   ├── Product.ts
│   │   ├── filterProducts.ts
│   │   └── filterProducts.test.ts
│   ├── application/               ← Casos de uso + puertos (interfaces)
│   │   ├── ports/
│   │   │   └── ProductRepository.ts   ← Puerto de salida (interfaz)
│   │   ├── GetProductsUseCase.ts
│   │   └── GetProductByIdUseCase.ts
│   ├── infrastructure/            ← Adaptadores secundarios (implementan puertos)
│   │   └── HttpProductRepository.ts
│   └── ui/                        ← Adaptadores primarios (React)
│       ├── components/
│       │   ├── Item.tsx
│       │   ├── Item.test.tsx
│       │   ├── Description.tsx
│       │   └── Description.test.tsx
│       ├── context/
│       │   └── ProductUseCasesContext.tsx  ← DI via React Context
│       ├── hooks/
│       │   ├── useProductList.ts
│       │   └── useProductDetail.ts
│       └── pages/
│           ├── ProductListPage.tsx
│           └── ProductDetailPage.tsx
└── shared/                        ← Componentes UI reutilizables sin dominio
    └── ui/
        ├── Header.tsx + Header.test.tsx
        ├── Search.tsx + Search.test.tsx
        └── Image.tsx  + Image.test.tsx
```

### Reglas de dependencia

```
domain ← application ← infrastructure
                     ← ui
```

- `domain` no importa nada del proyecto.
- `application` solo importa de `domain`.
- `infrastructure` implementa puertos de `application`.
- `ui` consume casos de uso a través de Context; nunca llama directamente a `infrastructure`.
- `shared/ui` no importa nada de ningún slice.

---

## Añadir un nuevo slice (ejemplo: `orders`)

1. Crear `src/orders/domain/Order.ts` — interfaz TypeScript pura.
2. Crear `src/orders/application/ports/OrderRepository.ts` — interfaz del puerto.
3. Crear `src/orders/application/CreateOrderUseCase.ts` — caso de uso.
4. Crear `src/orders/infrastructure/HttpOrderRepository.ts` — implementa el puerto.
5. Crear `src/orders/ui/context/OrderUseCasesContext.tsx` — DI via Context.
6. Crear hooks, componentes y páginas en `src/orders/ui/`.
7. Instanciar repositorio y casos de uso en `src/app/App.tsx` y añadir rutas.

---

## Convenciones de nombrado

| Elemento | Convención | Ejemplo |
|----------|-----------|---------|
| Componente React | PascalCase | `Item`, `Description`, `Header` |
| Props interface | `<Nombre>Props` | `ItemProps`, `HeaderProps` |
| Hook | `use` + dominio | `useProductList`, `useProductDetail` |
| Caso de uso | `<Verbo><Entidad>UseCase` | `GetProductsUseCase` |
| Puerto (interfaz) | `<Entidad>Repository` | `ProductRepository` |
| Adaptador HTTP | `Http<Entidad>Repository` | `HttpProductRepository` |
| Archivo de test | mismo nombre + `.test` | `Item.test.tsx` |

---

## Testing

### Stack
- **Vitest** — runner
- **jsdom** — entorno DOM simulado
- **@testing-library/react** — render y queries
- **@testing-library/jest-dom** — matchers (`toBeInTheDocument`, `toHaveAttribute`…)
- **@testing-library/user-event** — simulación de interacción real

### Configuración
- `vite.config.ts` — `test.environment: 'jsdom'`, `test.setupFiles: ['./test/setup.ts']`
- `test/setup.ts` — importa jest-dom y registra `afterEach(cleanup)`

### Co-ubicación
Los tests viven junto al código que prueban (`Item.tsx` / `Item.test.tsx`). La excepción es `test/setup.ts`, que es infraestructura global.

### Qué testear y cómo

| Tipo | Herramienta | Qué verificar |
|------|-------------|--------------|
| Función pura (dominio) | `vitest` | Outputs dados inputs; sin render |
| Componente UI | `render` + `screen` | Que muestra los datos correctos |
| Interacción | `userEvent` | Que los callbacks se llaman con el valor correcto |
| Componente con Router | `MemoryRouter` como wrapper | Links con `href` correcto |
| Error de imagen | `fireEvent.error` | Que aplica el fallback SVG |

### Queries preferidas (en orden)
1. `getByRole` — semántica ARIA (preferida siempre)
2. `getByText` — texto visible
3. `getByAltText` — imágenes
4. `queryBy*` — cuando el elemento puede no existir (no lanza error)

### Mock de funciones
```ts
const fn = vi.fn()
expect(fn).toHaveBeenCalledWith('valor')
```

---

## Sistema de diseño

### Colores personalizados (tailwind.config.js)
| Token | Uso |
|-------|-----|
| `petal-50` | Fondo suave de tarjetas |
| `petal-500` | Acento (foco en inputs) |
| `petal-700` | Acento oscuro |
| `leaf-500` | Verde medio |
| `leaf-700` | Precios, links, CTA |

### Tipografía
- `font-sans` → Inter (texto general)
- `font-display` → Lobster (logo del header)

### Imágenes
Siempre usar el componente `<Image>` de `shared/ui/Image.tsx`. Aplica `object-cover` en contenedores `aspect-square` para que no queden espacios en blanco. Si la imagen falla, muestra un SVG inline como fallback.

---

## Backend mock

- **Puerto**: 3001
- **Base de datos**: `backend-mock/db.json`
- **Rutas**: `backend-mock/routes.json` mapea `/api/product` → `/product`
- **Versión**: `json-server@0.17.4` (v1.x rompe el formato de `routes.json`)
- **Endpoints disponibles**:
  - `GET /api/product` — lista completa
  - `GET /api/product/:id` — producto por id

Para añadir productos, editar `backend-mock/db.json` directamente. json-server recarga automáticamente.

---

## Decisiones clave

**React Context como DI container**: los casos de uso se instancian una sola vez en `App.tsx` y se inyectan via `ProductUseCasesProvider`. La UI nunca importa `HttpProductRepository` directamente — esto permite sustituir la implementación en tests sin mockear módulos.

**Filtrado en el hook, no en el caso de uso**: `filterProducts` se aplica en `useProductList` porque es una operación de presentación (client-side, en tiempo real). El caso de uso `GetProductsUseCase` solo fetcha — no filtra — para mantener la separación de responsabilidades.

**`filterProducts` como función pura en domain**: aunque la usa el hook de UI, la lógica de filtrado pertenece al dominio (qué campos son relevantes para buscar). Separarla permite testearla sin React.

**`json-server` pinned a `^0.17.4`**: la v1.x cambió el formato del fichero `routes.json` de forma incompatible.
