# Dashboard de Vocaria

Este dashboard moderno muestra el progreso del usuario en sus roadmaps de aprendizaje de vocabulario.

## Características

- **Vista general de estadísticas**: Muestra el progreso general del usuario
- **Estadísticas detalladas**: Progreso específico en vocabulario y exámenes
- **Filtros por dificultad**: Filtra roadmaps por nivel de dificultad (fácil, medio, difícil)
- **Cards de roadmap**: Muestra información detallada de cada roadmap
- **Diseño responsivo**: Adaptado para móviles, tablets y desktop
- **Modo oscuro**: Soporte completo para tema oscuro
- **Estados de carga**: Skeletons de carga para mejor UX
- **Manejo de errores**: Gestión elegante de errores con opción de reintentar

## Componentes

### RoadmapCard

Muestra información detallada de un roadmap individual:

- Nombre y tema del roadmap
- Nivel de dificultad
- Progreso visual con barra de progreso
- Estadísticas de unidades (completadas, en progreso, pendientes)
- Botón de acción para continuar aprendiendo

### StatsCard

Vista general del progreso del usuario:

- Número total de roadmaps
- Unidades totales
- Progreso general con barra visual

### DetailedStats

Estadísticas más específicas:

- Progreso en vocabulario (palabras aprendidas)
- Progreso en exámenes completados

### DifficultyFilter

Filtro interactivo por dificultad:

- Botones para cada nivel de dificultad
- Contador de roadmaps por dificultad
- Animaciones suaves al seleccionar

### LoadingSkeleton

Skeletons de carga para mejorar la experiencia de usuario durante la carga de datos.

## Tecnologías utilizadas

- **Next.js 14** con App Router
- **TypeScript** para tipado estático
- **Tailwind CSS** para estilos
- **HeroUI** para componentes base
- **Axios** para peticiones HTTP
- **js-cookie** para manejo de cookies

## Paleta de colores

El dashboard utiliza la paleta de colores del proyecto:

- **Primary**: #FD88FF (rosa/magenta)
- **Secondary**: rgba(255, 255, 255, 0.1)
- **Brand**: #E82438 (rojo)
- **Dark**: #1E1E1E (gris oscuro)

## API

El dashboard consume el endpoint:

```
GET /api/v1/roadmaps/user
Authorization: Bearer {token}
```

La respuesta incluye información detallada sobre:

- Roadmaps del usuario
- Unidades de cada roadmap
- Progreso de vocabulario
- Estado de exámenes
- Estadísticas de completado

## Estructura de archivos

```
features/dashboard/
├── components/
│   ├── RoadmapCard.tsx
│   ├── StatsCard.tsx
│   ├── DetailedStats.tsx
│   ├── DifficultyFilter.tsx
│   ├── LoadingSkeleton.tsx
│   └── index.ts
├── hooks/
│   └── useDashboard.ts
├── interfaces/
│   └── roadmap.ts
├── services/
│   └── roadmaps.ts
└── README.md
```
