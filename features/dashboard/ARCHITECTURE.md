# Arquitectura del Dashboard

## Flujo de datos

```
Dashboard Page
    ↓
useDashboard Hook
    ↓
CookiesClient.get(AccessToken)
    ↓
getUserRoadmaps(token)
    ↓
API: GET /api/v1/roadmaps/user
    ↓
Response: RoadmapsResponse
    ↓
setRoadmaps() + setFilteredRoadmaps()
    ↓
Render Components:
    - StatsCard (progreso general)
    - DetailedStats (vocabulario + exámenes)
    - DifficultyFilter (filtros)
    - RoadmapCard[] (cards individuales)
```

## Estados del componente

```
Loading State:
- LoadingSkeleton components
- Animate pulse effects

Error State:
- Error message display
- Retry button with refetch()

Success State:
- StatsCard with overall progress
- DetailedStats with specific metrics
- DifficultyFilter for filtering
- Grid of RoadmapCard components

Empty State:
- No roadmaps message
- Call to action button
```

## Responsive Design

```
Mobile (< 768px):
- Single column layout
- Stacked components
- Touch-friendly buttons

Tablet (768px - 1024px):
- Two column grid
- Balanced spacing
- Medium-sized components

Desktop (> 1024px):
- Three column grid
- Full feature set
- Optimal spacing
```
