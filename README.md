# Rick & Morty Lit

Aplicación web que consume la [Rick and Morty API](https://rickandmortyapi.com/) para mostrar, buscar y gestionar personajes favoritos. Construida con **Web Components** usando **Lit 3** y empaquetada con **Vite**.

---

## Tecnologías

| Herramienta | Versión | Rol |
|---|---|---|
| [Lit](https://lit.dev/) | ^3.3.2 | Framework de Web Components |
| [Vite](https://vitejs.dev/) | ^8.0.0 | Bundler / servidor de desarrollo |
| Rick and Morty API | — | Fuente de datos de personajes |
| `localStorage` | — | Persistencia de favoritos en el navegador |

---

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Generar build de producción
npm run build

# Previsualizar el build
npm run preview
```

---

## Funcionalidades

### Listado de personajes
- Carga automática de personajes desde la Rick and Morty API al iniciar la aplicación.
- Los personajes se muestran en una cuadrícula responsiva de tarjetas.
- Cada tarjeta muestra la **imagen** y el **nombre** del personaje.

### Búsqueda en tiempo real
- Campo de búsqueda que filtra personajes por nombre consultando la API directamente.
- La búsqueda se realiza a medida que el usuario escribe (evento `input`).
- Al buscar se reinicia a la página 1 y la paginación se actualiza en consecuencia.
- Si no hay resultados la grilla se vacía sin errores en pantalla.

### Sistema de Favoritos
- Cada tarjeta tiene un botón de estrella para marcar/desmarcar el personaje como favorito.
  - Estrella rellena (`star-fill.png`) → personaje marcado como favorito.
  - Estrella sin relleno (`star-bold.png`) → personaje no favorito.
- Los favoritos se persisten en `localStorage` bajo la clave `favoriteCharacters`.
- El estado de favorito se recupera automáticamente al cargar o paginar.

### Filtro "Mis favoritos"
- Botón **Mis favoritos** en la barra superior para alternar entre la vista general y la vista de favoritos.
- En modo favoritos:
  - Se muestran únicamente los personajes guardados en `localStorage`.
  - La paginación se oculta (no aplica al listado local).
  - La búsqueda queda deshabilitada.
- Al desactivar el filtro se retorna a la página y búsqueda previas al cambio.

### Modal de detalle de personaje
- Al hacer clic en la **imagen** de una tarjeta se abre un modal con información ampliada.
- Información mostrada en el modal:
  - Imagen del personaje
  - Nombre
  - Estado (`status`)
  - Género (`gender`)
  - Especie (`species`)
  - Origen (`origin`)
  - Ubicación actual (`location`)
- El modal se cierra con el botón **CERRAR** (usa el icono `x-bold.png`).
- Fondo oscuro semitransparente como overlay mientras el modal está abierto.

### Paginación inteligente
- Paginación con botones **< Anterior** y **Siguiente >** más botones de página numerados.
- Algoritmo de páginas visibles:
  - Si hay 6 páginas o menos → muestra todas.
  - Si la página actual está al inicio → `1 2 3 ... N-1 N`.
  - Si está al final → `1 2 ... N-2 N-1 N`.
  - En cualquier otro caso → `1 ... P-1 P P+1 ... N`.
- La paginación se oculta automáticamente en el modo de favoritos.
- Los botones anterior/siguiente se deshabilitan cuando no hay más páginas.

---

## Arquitectura de componentes

```
HomePage  (index.js)
├── HeaderComponent              → Encabezado con título
├── SearchFavoritesComponent     → Barra de búsqueda + botón favoritos
├── GridListComponent            → Grilla principal, lógica de API y estado
│   ├── CardCharacterComponent   → Tarjeta individual de personaje
│   └── ModalCharacterComponent  → Modal de detalle (overlay)
└── PaginationComponent          → Controles de paginación
```

### Comunicación entre componentes

Los componentes se comunican mediante **Custom Events** de forma desacoplada:

| Evento | Origen | Destino | Descripción |
|---|---|---|---|
| `search-character` | `SearchFavoritesComponent` | `HomePage` → `GridListComponent` | Dispara búsqueda por nombre |
| `toggle-favorites-filter` | `SearchFavoritesComponent` | `HomePage` → `GridListComponent` | Alterna el filtro de favoritos |
| `pagination-data-changed` | `GridListComponent` | `HomePage` → `PaginationComponent` | Actualiza el estado de la paginación |
| `page-change` | `PaginationComponent` | `HomePage` → `GridListComponent` | Navega a una página específica |
| `favorite-toggled` | `CardCharacterComponent` | `GridListComponent` | Notifica el cambio de estado de favorito |
| `open-modal` | `CardCharacterComponent` | `GridListComponent` | Solicita abrir el modal con un personaje |
| `close-modal` | `ModalCharacterComponent` | `GridListComponent` | Cierra el modal actual |

---

## Estructura de archivos

```
08-RickAndMortiLit/
├── index.html                      # Punto de entrada HTML
├── index.js                        # Componente raíz <home-page>
├── package.json
├── .gitignore
└── src/
    ├── assets/
    │   └── icons/
    │       ├── search.png          # Icono de búsqueda
    │       ├── star.png            # Icono estrella base
    │       ├── star-bold.png       # Estrella vacía (no favorito)
    │       ├── star-fill.png       # Estrella rellena (favorito)
    │       └── x-bold.png         # Icono de cierre del modal
    └── components/
        ├── HeaderComponent.js
        ├── SearchFavoritesComponent.js
        ├── GridListComponent.js
        ├── CardCharacterComponent.js
        ├── ModalCharachterComponent.js
        └── PginationComponent.js
```

---

## .gitignore

Solo se excluye la carpeta de dependencias:

```
node_modules
```

Los iconos en `src/assets/icons/` **sí se suben al repositorio** ya que son recursos estáticos necesarios para el correcto funcionamiento visual de la aplicación.
