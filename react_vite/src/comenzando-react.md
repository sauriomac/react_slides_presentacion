# Comenzando a Desarrollar con React

## Presentación Inicial – React y su Ecosistema
**Duración estimada:** 1 Hora

---

## 1. Etimología de React
React proviene del verbo inglés **“To React” = Reaccionar**.  
La interfaz responde automáticamente a los cambios de datos.

**Ejemplo**
```js
setContador(contador + 1)
```

React es una biblioteca basada en la idea de interfaces reactivas: declaras cómo debe verse la UI según un estado y React se encarga de actualizarla cuando cambia ese estado. Esto facilita pensar en la UI en términos de componentes pequeños, predecibles y reutilizables.

## 2. ¿Qué es React?

React es una librería de JavaScript para construir interfaces de usuario mediante componentes. Es declarativa (describes el UI por estado), basada en componentes y usa un Virtual DOM para optimizar actualizaciones.

Diferencia clave: React es una "librería" —añade capacidades concretas— mientras que frameworks (Angular, Ember) imponen más estructura y convenciones.

**Ejemplo**
```jsx
function Saludo({ nombre }) {
  return <h1>Hola {nombre}</h1>
}
```

## 3. ¿Qué Trae React?

JSX

JSX es una sintaxis que mezcla JavaScript y una sintaxis parecida a HTML. Es
azúcar sintáctico que se transforma en llamadas a `React.createElement` o al
runtime de JSX. Facilita declarar la UI de forma legible.

Ejemplo:
```jsx
function Saludo({ nombre }) {
  return <h1>Hola {nombre}</h1>
}
```

Hooks

Los hooks son funciones que permiten usar estado y efectos en componentes
funcionales (`useState`, `useEffect`, `useReducer`, etc.). Reglas: sólo
llamarlos en el tope del componente y desde funciones de React.

Ejemplo rápido:
```jsx
import { useState, useEffect } from 'react'
function Contador(){
  const [c, setC] = useState(0)
  useEffect(()=>{ document.title = `Contador ${c}` }, [c])
  return <button onClick={() => setC(n => n + 1)}>+{c}</button>
}
```

Componentes

Los componentes son las piezas reutilizables de UI. Pueden ser funcionales o
de clase (hoy preferimos las funcionales). Deben tener una sola
responsabilidad y recibir datos vía `props`.

Ejemplo:
```jsx
function Tarjeta({ titulo, children }){
  return (
    <section className="tarjeta">
      <h3>{titulo}</h3>
      <div>{children}</div>
    </section>
  )
}
```

Virtual DOM

El Virtual DOM es una representación ligera del DOM real que React utiliza
para calcular diffs y aplicar sólo los cambios necesarios al DOM real,
minimizando operaciones costosas.

Ejemplo conceptual: al cambiar el `state`, React recalcula la UI virtual,
compara con la anterior y actualiza sólo los nodos que difieren.

Router

El router (cliente) permite navegación sin recargar la página en SPAs.
`react-router` es la opción más popular; mapea rutas a componentes.

Ejemplo con `react-router`:
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  )
}
```

Estado global

El estado global sirve para compartir datos entre distintas zonas de la
app. Opciones: Context API (ligero), Redux/Redux Toolkit (predecible), o
alternativas modernas como Zustand o Recoil.

Ejemplo simple con Context:
```jsx
const AuthContext = createContext(null)
function AuthProvider({children}){
  const [user, setUser] = useState(null)
  return <AuthContext.Provider value={{user, setUser}}>{children}</AuthContext.Provider>
}
```

Cliente HTTP

Herramientas para consumir APIs: la API nativa `fetch` o librerías como
`axios` o `react-query` para manejo avanzado (caching, retries).

Ejemplo con `fetch` en `useEffect`:
```jsx
import { useEffect, useState } from 'react'
function Usuarios(){
  const [users, setUsers] = useState([])
  useEffect(()=>{
    let mounted = true
    fetch('/api/users')
      .then(r => r.json())
      .then(data => mounted && setUsers(data))
    return () => { mounted = false }
  }, [])
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}
```

## 4. ¿Qué es una Librería?

JavaScript es el lenguaje base de React: dinámico, con prototipos y amplia compatibilidad en navegadores. Con ES6+ dispones de sintaxis moderna (arrow functions, destructuring, async/await) muy usada en React.

Ejemplo moderno:
```js
const sumar = (a, b) => a + b
async function fetchData(url) {
  const res = await fetch(url)
  return res.json()
}
```

## 5. Componentes

Los componentes son las unidades básicas de una aplicación React. Pueden ser funcionales (hooks) o de clase (menos comunes hoy). Cada componente recibe `props` y puede tener `state` local. Se recomiendan componentes pequeños y con una única responsabilidad.

Ejemplo mínimo (componente funcional):

```jsx
function Tarjeta({ titulo, children }) {
  return (
    <article className="tarjeta">
      <h3>{titulo}</h3>
      <div>{children}</div>
    </article>
  )
}
```

Ventajas de diseñar con componentes:
- Reutilización
- Testabilidad
- Separación de preocupaciones

## 6. JSX

JSX es una sintaxis que permite escribir elementos parecidos a HTML dentro de JavaScript. Es azúcar sintáctico que se transpila a llamadas a `React.createElement` o al runtime de JSX.

Ejemplo con expresiones y condicionales:

```jsx
const nombre = "Ana"
return (
  <div>
    <h1>Hola {nombre}</h1>
    {nombre && <p>Bienvenida, {nombre}!</p>}
  </div>
)
```

Nota: las expresiones entre llaves `{}` pueden contener cualquier JavaScript válido.

## 7. Props

`props` son los parámetros que el padre pasa al componente hijo. Son inmutables desde la perspectiva del componente receptor: si se necesita cambiar el dato, el padre debe manejar el estado.

Ejemplo con valores por defecto y `children`:
```jsx
function Saludo({ nombre = 'Invitado', children }) {
  return (
    <div>
      <h1>Hola {nombre}</h1>
      {children}
    </div>
  )
}

// Uso
<Saludo nombre="Pedro"><p>Mensaje extra</p></Saludo>
```

Puedes usar `PropTypes` o TypeScript para validar los tipos de `props`.

## 8. State

`state` son los datos locales que un componente controla y que, al cambiar, provocan una re-renderización. En componentes funcionales se usan hooks como `useState`.

Puntos importantes:
- Actualizar `state` con la función `setX` es asíncrono y puede agruparse (batching).
- Para actualizaciones basadas en el valor anterior, usa la forma funcional: `setCount(c => c + 1)`.

Ejemplo — contador usando valor previo:
```jsx
function ContadorSeguro() {
  const [count, setCount] = useState(0)
  const incrementar = () => setCount(c => c + 1)
  return <button onClick={incrementar}>Contador: {count}</button>
}
```


## 9. Hooks

Los hooks son funciones que permiten usar estado y otras características de React en componentes funcionales. Reglas clave:
- Sólo llamar hooks en el nivel superior del componente (no dentro de condicionales o bucles).
- Sólo llamar hooks desde funciones de React (componentes o custom hooks).

Ejemplo: `useEffect` para efectos secundarios y `useState`:
```jsx
import { useState, useEffect } from 'react'

function EjemploEfecto() {
  const [texto, setTexto] = useState('')
  useEffect(() => {
    console.log('Componente montado o texto cambió:', texto)
  }, [texto])
  return <input value={texto} onChange={e => setTexto(e.target.value)} />
}
```

Ejemplo de custom hook `useLocalStorage`:
```js
import { useState, useEffect } from 'react'

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : initial
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])
  return [state, setState]
}
```

## 10. Custom Hooks

Los custom hooks son funciones JavaScript que reutilizan lógica de React (estado, efectos, etc.). Permiten extraer lógica de componentes y compartirla entre múltiples componentes. Un custom hook es simplemente una función que llama a otros hooks.

**Reglas para crear custom hooks:**
- Deben ser funciones cuyo nombre comience con `use` (convención).
- Deben llamar a otros hooks de React internamente.
- Deben retornar datos o funciones que el componente usará.

**¿Por qué crear custom hooks?**
- **Reutilización de lógica**: en lugar de duplicar código, creas un hook.
- **Legibilidad**: extrae lógica compleja del componente hacia un hook independiente.
- **Testabilidad**: hooks son funciones puras más fáciles de probar.

**Ejemplo 1: `useLocalStorage`**

Un hook para sincronizar estado con localStorage del navegador:

```js
import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  // Inicializa desde localStorage o usa el valor por defecto
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  // Sincroniza cambios de state con localStorage
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(error)
    }
  }

  return [storedValue, setValue]
}

// Uso:
function App() {
  const [name, setName] = useLocalStorage('name', 'Anónimo')
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Tu nombre: {name}</p>
    </div>
  )
}
```

**Ejemplo 2: `useFetch`**

Hook para manejar peticiones HTTP con loading y error:

```js
import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch(url)
        if (!response.ok) throw new Error(`Error ${response.status}`)
        const json = await response.json()
        if (isMounted) setData(json)
      } catch (err) {
        if (isMounted) setError(err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchData()
    return () => { isMounted = false } // Cleanup

  }, [url])

  return { data, loading, error }
}

// Uso:
function UserList() {
  const { data: users, loading, error } = useFetch('/api/users')
  
  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error}</p>
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}
```

**Ejemplo 3: `useDebounce`**

Hook para debouncear valores (útil para búsquedas, redimensionamiento):

```js
import { useState, useEffect } from 'react'

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

// Uso:
function SearchUsers() {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 300)
  const { data: results } = useFetch(`/api/search?q=${debouncedSearchTerm}`)

  return (
    <div>
      <input 
        type="text"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        placeholder="Buscar usuarios..."
      />
      <ul>
        {results?.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </div>
  )
}
```

**Ejemplo 4: `useToggle`**

Hook simple para manejar booleanos:

```js
import { useState, useCallback } from 'react'

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)
  const toggle = useCallback(() => setValue(v => !v), [])
  return [value, toggle]
}

// Uso:
function Modal() {
  const [isOpen, toggleOpen] = useToggle(false)
  return (
    <div>
      <button onClick={toggleOpen}>Abrir Modal</button>
      {isOpen && <div className="modal">Modal abierto</div>}
    </div>
  )
}
```

**Patrones avanzados:**
- **Composición de hooks**: usa custom hooks dentro de otros custom hooks.
- **Manejo de dependencias**: ten cuidado con el array de dependencias en `useEffect`.
- **Cleanup**: retorna una función de limpieza en `useEffect` si es necesario (timers, suscripciones).

## 11. Estructura de Carpetas

Una estructura común y minimalista para proyectos React:

```
src/
 ├─ components/   # Componentes reutilizables (Header, Button, Card...)
 ├─ pages/        # Vistas o rutas (Home, About, Dashboard)
 ├─ hooks/        # Custom hooks (useAuth, useLocalStorage)
 ├─ services/     # Lógica de acceso a APIs (apiClient, authService)
 ├─ styles/       # Variables globales y utilidades CSS
 ├─ App.jsx       # Componente raíz
 └─ main.jsx      # Punto de entrada (renderizado)
```

Breve descripción:
- `components/`: componentes pequeños y específicos.
- `pages/`: vistas mapeadas a rutas (si usas router).
- `hooks/`: hooks reutilizables entre componentes.
- `services/`: abstracciones a la capa de red o almacenamiento.

Ejemplo de `App.jsx` simple:
```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
```

## 12. Virtual DOM

El Virtual DOM (VDOM) es una representación ligera y en memoria del DOM real del navegador. React lo usa internamente para calcular qué cambios necesitan hacerse en el DOM físico, optimizando así las operaciones costosas.

**¿Por qué existe?**
- El DOM real es lento: manipular elementos del DOM cuesta mucho tiempo en el navegador.
- El Virtual DOM es rápido: es una estructura JavaScript pura, sin vincular a la página.
- React calcula diferencias (diffs) entre el VDOM anterior y el nuevo, y aplica sólo los cambios mínimos necesarios al DOM real.

**Flujo del Virtual DOM:**
1. Cambias estado con `setState` o `useState`.
2. React renderiza una nueva versión virtual del componente en memoria.
3. React compara (diff) el VDOM anterior con el nuevo.
4. React identifica qué nodos cambiaron.
5. React aplica **sólo esos cambios específicos** al DOM real del navegador.
6. El navegador repinta/reflow sólo las partes afectadas.

**Ejemplo visual:**
```jsx
function Contador() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  )
}
```

Cuando haces clic:
- El estado `count` cambia.
- React crea un **nuevo VDOM** con el valor actualizado.
- Compara: el texto `<p>` cambió de "Contador: 0" a "Contador: 1".
- React actualiza **sólo ese texto** en el DOM real; el botón y el div no se tocan.
- Sin VDOM: el navegador habría tenido que re-renderizar todo el elemento y sus hijos, mucho más lentamente.

**Keys y optimización:**
Cuando renderizas listas, React usa `key` para rastrear qué elemento es cuál entre re-renders. Esto permite que React reutilice nodos del DOM cuando es posible:

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  )
}

// Si añades un nuevo item al inicio, React sabrá que los demás items mostraron,
// gracias a las keys. Sin keys, React los recrearía todos (muy ineficiente).
```

**Reconciliación (Diffing algorithm):**
React usa heurísticas para comparar árboles VDOM de forma eficiente:
- Compara tipos de elementos: si un `<div>` se convierte en `<span>`, React descarta y recrea.
- Compara atributos y props.
- Recorre recursivamente los hijos.
- El resultado es que React detecta cambios en tiempo O(n) en lugar de O(n³).

## 13. Versiones de React

React ha evolucionado significativamente desde su lanzamiento. Cada versión trae mejoras, nuevas características y optimizaciones. Es importante estar al tanto de cambios para mantener compatibilidad y aprovechar características nuevas.

**Historia de versiones principales:**

- **React 16.0 – "Fiber" (2017)**: Arquitectura interna completamente reescrita. Introdujo la capacidad de pausar y reanudar rendering, mejorando el rendimiento especialmente en aplicaciones grandes.

- **React 16.8 – Hooks (2019)**: Revolución: permiten usar estado y otros features en componentes funcionales. Cambió el paradigma; componentes de clase dejaron de ser necesarios. `useState`, `useEffect`, `useContext`, etc.
  ```jsx
  // Antes: componentes de clase era la única forma de tener estado
  // Después: componentes funcionales con hooks
  function Counter() {
    const [count, setCount] = useState(0)
    return <button onClick={() => setCount(count + 1)}>{count}</button>
  }
  ```

- **React 17 – "No Breaking Changes" (2020)**: Sin nuevas características grandes, enfocado en compatibilidad hacia adelante y mejoras internas.

- **React 18 – Concurrency & Suspense (2022)**: Rendering concurrente, Automatic Batching, `useTransition`, `useDeferredValue`. Mayor control sobre prioridades de updates. Mejor soporte para Suspense.
  ```jsx
  // useTransition: marca updates como no urgentes
  const [isPending, startTransition] = useTransition()
  startTransition(() => {
    setSearchResults(buscar(query))
  })
  ```

- **React 19 (2024)**: Actions, Form Components mejorados, Compiler experimental. Simplificación de formularios y mejor integración con servidores.

**Compatibilidad:**
- Siempre verifica los peer dependencies de librerías que uses; muchas requieren versiones mínimas de React.
- Usa `package.json` para fijar versiones específicas si necesitas estabilidad en equipos grandes.
- Los cambios de major version (17 → 18) suelen requerir algunos ajustes; los de minor (18.0 → 18.1) son generalmente retro-compatibles.

**Documentación:**
Siempre consulta [react.dev](https://react.dev) (nueva documentación oficial) o la documentación de la versión específica que uses. Los cambios pueden afectar comportamiento e APIs.

## 14. Frameworks sobre React

Los frameworks construidos sobre React añaden capas de abstracción, convenciones, herramientas integradas y decisiones arquitectónicas que facilitan construir aplicaciones completas, no sólo componentes aislados. La diferencia clave es que React es una librería (UI), mientras que un framework es una solución completa.

**¿Por qué usar un framework sobre React?**

React te da control máximo pero también responsabilidad máxima: debes decidir por ti mismo:
- ¿Cómo manejo el enrutamiento (routing)?
- ¿Cómo cargo datos del servidor?
- ¿Cómo optimizo para SEO?
- ¿Cómo organizo el código?
- ¿Cómo despliego?

Un framework responde estas preguntas por ti, proporcionando convenciones probadas y herramientas integradas.

**Qué aportan los frameworks típicamente:**
- **Enrutamiento integrado**: mapeo automático de rutas a componentes.
- **Rendering del lado del servidor (SSR) o generación estática (SSG)**: generar HTML en el servidor o en build time para mejor SEO y rendimiento inicial.
- **Data fetching integrado**: métodos estándar para cargar datos (en el servidor o cliente).
- **API routes / Backend integrado**: define endpoints API sin necesidad de servidor separado.
- **Optimizaciones automáticas**: code splitting, image optimization, etc.
- **Deploy simplificado**: funciona con plataformas específicas de deploy.
- **File-based routing**: rutas basadas en la estructura de carpetas (sin configuración manual).

**Comparación: React puro vs Framework**

Con React puro:
```jsx
// src/App.jsx - manualmente configuras todo
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
```

Con un framework (Next.js):
```jsx
// app/page.jsx - automático basado en archivo
export default function Home() {
  return <h1>Home</h1>
}

// app/about/page.jsx - automático basado en archivo
export default function About() {
  return <h1>About</h1>
}
```

**Casos de uso:**
- **React puro**: Aplicaciones pequeñas, experimentación, librerías reutilizables, dashboards internos.
- **Frameworks**: Aplicaciones producción grandes, necesidad de SEO, múltiples equipos, requisitos de SSR/SSG.

## 15. Frameworks Importantes

- Next.js → Enrutamiento por archivos, SSR/SSG, API routes, optimizaciones para SEO.
  Ejemplo de página en Next.js:
  ```jsx
  // pages/index.jsx
  export default function Home() {
    return <h1>Bienvenido a Next.js</h1>
  }
  ```
- Remix → Enfoque en carga de datos y rendimiento del servidor, rutas basadas en archivos.
- Gatsby → Generador de sitios estáticos, ideal para blogs y sitios con contenido, con plugins para data sources.

## 16. `useEffect`

`useEffect` sirve para ejecutar efectos secundarios: peticiones, suscripciones, timers, y limpieza al desmontar. Sintaxis clave incluye la función de limpieza y el array de dependencias.

Ejemplo: fetch de datos al montar y limpieza de un timer:
```jsx
import { useEffect, useState } from 'react'

function Usuarios() {
  const [users, setUsers] = useState([])
  useEffect(() => {
    let mounted = true
    fetch('/api/users')
      .then(r => r.json())
      .then(data => mounted && setUsers(data))
    return () => { mounted = false } // limpieza simple
  }, []) // []: se ejecuta solo al montar
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}
```

Ejemplo con cleanup para un timer:
```jsx
useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000)
  return () => clearInterval(id)
}, [])
```

## 17. Mutadores de Estado

Nunca mutes directamente el `state` (ej. objetos o arreglos). En su lugar, crea copias inmutables usando spread, métodos que devuelven nuevas referencias o actualizadores funcionales.

Incorrecto (muta directamente):
```js
const obj = state.obj
obj.count = 5
setState({ ...state }) // puede no detectar cambio correctamente
```

Correcto (inmutable):
```js
setState(prev => ({
  ...prev,
  obj: { ...prev.obj, count: 5 }
}))

// Para arrays
setItems(prev => [...prev, nuevoItem])
```

Usar la inmutabilidad facilita el razonamiento, evita bugs y permite optimizaciones (re-renderings basados en referencias).

## 18. Redux

Redux es una solución para estado global con un flujo predecible: acciones -> reducers -> store. Actualmente se recomienda usar Redux Toolkit para reducir boilerplate.

Conceptos y ejemplo mínimo con Redux Toolkit:
```js
// counterSlice.js (Redux Toolkit)
import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    increment: state => state + 1,
    decrement: state => state - 1
  }
})

export const { increment, decrement } = counterSlice.actions
export default counterSlice.reducer
```

En un componente con React-Redux hooks:
```jsx
import { useSelector, useDispatch } from 'react-redux'
import { increment } from './counterSlice'

function ContadorRedux() {
  const count = useSelector(state => state.counter)
  const dispatch = useDispatch()
  return <button onClick={() => dispatch(increment())}>Redux: {count}</button>
}
```

Nota: Redux no es la única opción para estado global; Context API, Zustand o Recoil pueden ser alternativas más simples según necesidad.

## 19. Redux sin Redux - Context API + useReducer

Replicar el patrón Redux usando solo React: Context API para compartir estado global y useReducer para manejar acciones. Alternativa ligera sin dependencias externas.

Ejemplo completo:
```jsx
const GlobalContext = createContext()

function globalReducer(state, action) {
  switch(action.type) {
    case 'INCREMENT': return {...state, counter: state.counter + 1}
    case 'DECREMENT': return {...state, counter: state.counter - 1}
    case 'ADD_TODO':
      return {...state, todos: [...state.todos, {id: Date.now(), text: action.payload, done: false}]}
    case 'TOGGLE_TODO':
      return {...state, todos: state.todos.map(t => t.id === action.payload ? {...t, done: !t.done} : t)}
    case 'RESET': return {counter: 0, todos: []}
    default: return state
  }
}

function GlobalProvider({children}) {
  const [state, dispatch] = useReducer(globalReducer, {counter: 0, todos: []})
  return <GlobalContext.Provider value={{state, dispatch}}>{children}</GlobalContext.Provider>
}

function useGlobalState() {
  const context = useContext(GlobalContext)
  if (!context) throw new Error('useGlobalState debe estar dentro de GlobalProvider')
  return context
}
```

## 20. JavaScript vs TypeScript

JavaScript es flexible, dinámico y rápido de aprender. El ecosistema moderno (ES6+) aporta sintaxis que facilita React: promesas/async, módulos, arrow functions.

Ejemplo con ES6+:
```js
// ES6+ features usados en React
const arrow = () => {}
const [a, b] = array
const { prop } = object
async function fetchData(url) {
  const res = await fetch(url)
  return res.json()
}
```

TypeScript aporta tipado estático opcional sobre JavaScript, mejorando mantenibilidad y autocompletado. Recomendado en proyectos medianos/grandes.

Ejemplo básico con TypeScript:
```ts
type Usuario = { id: number; name: string }
let edad: number = 20
function saludar(u: Usuario) { return `Hola ${u.name}` }
```

## 21. Herramientas Necesarias

- `Node.js` (entorno runtime y gestor de paquetes)
- `npm` o `pnpm`/`yarn` (instalación de dependencias)
- `VS Code` (editor recomendado)
- Navegador moderno (Chrome/Firefox/Safari) con herramientas de desarrollador

Versiones recomendadas:
- Node.js: 18.x o superior
- npm: 9.x o superior

## 22. Flujo de Desarrollo

Un flujo típico para crear una app React:
1. Crear proyecto (`npm create vite@latest` / `npx create-react-app`)
2. Diseñar componentes y estructura de carpetas
3. Implementar estado local y global según necesidad
4. Añadir rutas (si aplica)
5. Integrar con APIs (fetch/axios)
6. Tests y optimizaciones (lighthouse, bundle analysis)
7. Build y deploy

## 23. Vite

Vite es una herramienta moderna para desarrollo con un servidor de
desarrollo ultrarrápido y build basado en esbuild/rollup. Es la opción
recomendada hoy para proyectos React nuevos.

Ventajas:
- Inicio instantáneo del dev server
- HMR muy rápido
- Configuración mínima

Crear nuevo proyecto con Vite:
```bash
npm create vite@latest mi-app -- --template react
cd mi-app
npm install
npm run dev    # Inicio instantáneo
npm run build  # Build optimizado
```

## 24. Funciones de Vite

- `Dev Server`: servidor de desarrollo con recarga rápida
- `HMR (Hot Module Replacement)`: actualiza módulos sin recargar la página, manteniendo el estado
- `Build producción`: usa Rollup para crear bundles optimizados

Características clave:
- Transpilación on-demand (solo lo que usas)
- Soporte nativo para TypeScript, JSX, CSS
- Tree-shaking automático en build

## 25. Babel

Babel es un transpilador que permite usar sintaxis de JS moderna y features
experimentales transformándolos a código compatible con navegadores antiguos.

Transformaciones comunes de Babel:
- Arrow functions → function expressions
- Template literals → concatenación de strings
- Clases → funciones constructoras
- Destructuring → asignaciones normales
- Import/Export → CommonJS

En setups modernos Vite y esbuild asumen parte de este rol, pero Babel sigue
útil para plugins y transformaciones específicas.

## 26. Resumen Conceptual

Resumen rápido de conceptos y cómo encajan:
- **React**: construir UIs declarativas con componentes
- **Vite/ESBuild**: herramientas para desarrollo rápido y build
- **Redux/Context**: soluciones para estado global
- **TypeScript**: tipado para código más seguro y mantenible

Flujo integrado: Código → Vite (HMR) → Deploy → Producción


## 27. ESBuild

`esbuild` es un bundler/compilador escrito en Go extremadamente rápido. Vite lo usa en parte para acelerar transformaciones y builds en modo dev. No reemplaza a Rollup para ciertas optimizaciones de producción, pero mejora tiempos de desarrollo.

Ejemplo: Vite se apoya en `esbuild` para transpilar TS/JS muy rápido durante el desarrollo.

## 27. Rollup

Rollup es un empaquetador (bundler) pensado para crear bundles optimizados, especialmente para librerías. Genera paquetes con tree-shaking efectivo y soporte para múltiples formatos (ESM, CJS, UMD).

Ejemplo de uso: Vite usa Rollup para la fase de `build` y generar el bundle final.

## 28. Tree Shaking

Tree shaking es la eliminación de código no usado durante el bundle. Funciona mejor con módulos ES (imports/exports). Para aprovecharlo, exports nombrados y evitar side-effects globales ayudan mucho.

Ejemplo:
```js
// utils.js
export function usada(){ }
export function noUsada(){ }

// Si sólo importas `usada`, el bundler puede eliminar `noUsada`.
import { usada } from './utils'
```

## 30. HMR (Hot Module Replacement)

HMR permite actualizar módulos en caliente sin recargar la página, manteniendo el estado de la aplicación cuando es posible. Esto acelera el desarrollo y mejora la experiencia al ajustar UI o lógica.

Ejemplo (uso diario): editar estilos o componentes y ver cambios instantáneos sin perder el estado del formulario.

## 31. DOM vs Virtual DOM

- DOM real: estructura manipulable por el navegador; operaciones en él son costosas.
- Virtual DOM: representación ligera en memoria usada por React para calcular cambios mínimos.

Flujo: cambiar estado → React actualiza Virtual DOM → diff → aplicar mínimos cambios al DOM real.

## 32. SPA (Single Page Application)

Aplicación que carga una sola página HTML y maneja navegación en cliente. Ventajas: experiencia fluida y control total; desventajas: SEO y tiempo hasta contenido inicial (se mitiga con SSR/SSG).

Ejemplo básico con `react-router`:
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  )
}
```

## 33. Routing

El enrutamiento en SPAs mapea rutas URL a componentes. `react-router` es la solución más popular en React.

Ejemplo de obtención de parámetros y navegación:
```jsx
import { useParams, useNavigate } from 'react-router-dom'

function Perfil(){
  const { id } = useParams()
  const nav = useNavigate()
  return (
    <div>
      <h2>Perfil {id}</h2>
      <button onClick={() => nav(-1)}>Volver</button>
    </div>
  )
}
```

## 34. API y Fetch

`fetch` es la API nativa para hacer peticiones HTTP. Usa `async/await` y maneja errores y estados (loading/error) para una UX correcta.

Ejemplo con manejo de errores:
```js
async function obtenerUsuarios() {
  try {
    const res = await fetch('/api/users')
    if (!res.ok) throw new Error('Error en la petición')
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
    throw err
  }
}
```

Consejo: para peticiones complejas o interceptores, considera `axios`.


## 35. Axios

`axios` es una librería popular para hacer peticiones HTTP con una API más cómoda que `fetch` (interceptores, timeouts, transformaciones). Soporta `async/await` y manejo simplificado de errores.

Ejemplo con `async/await`:
```js
import axios from 'axios'

async function obtenerUsuarios() {
  try {
    const { data } = await axios.get('/api/users')
    return data
  } catch (err) {
    console.error(err)
    throw err
  }
}
```

Interceptors para agregar headers o manejo global de errores:
```js
axios.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${token}`
  return config
})
```

## 36. Context API

Context API permite compartir datos entre componentes sin prop-drilling. Ideal para temas, usuario autenticado o configuraciones globales.

Ejemplo de Provider y consumo:
```jsx
const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>
}

function Perfil() {
  const { user } = useContext(AuthContext)
  return <div>{user ? user.name : 'No autenticado'}</div>
}
```

## 37. `useReducer`

`useReducer` es útil para lógica de estado compleja o cuando las actualizaciones dependen de acciones explícitas (similar a Redux pero local).

Ejemplo contador con `useReducer`:
```js
function reducer(state, action) {
  switch(action.type) {
    case 'increment': return { count: state.count + 1 }
    case 'decrement': return { count: state.count - 1 }
    default: return state
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 })
```

## 38. Testing

Testing en React suele combinar `Jest` (runner/assertions) y `React Testing Library` (pruebas enfocadas en comportamiento y accesibilidad).

Ejemplo de test simple:
```js
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contador from './Contador'

test('incrementa contador', async () => {
  render(<Contador />)
  const btn = screen.getByRole('button', { name: /incrementar/i })
  await userEvent.click(btn)
  expect(screen.getByText(/contador: 1/i)).toBeInTheDocument()
})
```

## 39. Deploy

- GitHub Pages: opción simple para sitios estáticos.
- GitHub Enterprise / GitHub Actions: GitHub Enterprise (self-hosted o cloud para organizaciones) permite flujos seguros de CI/CD integrados con `GitHub Actions`. Ideal para despliegues internos, políticas de seguridad y matrices de runners personalizadas.

  Ejemplo básico con `GitHub Actions` (workflow simple):
  ```yaml
  name: Deploy
  on: [push]
  jobs:
    build-deploy:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v3
        - name: Setup Node
          uses: actions/setup-node@v4
          with:
            node-version: '18'
        - run: npm ci && npm run build
        - name: Deploy to server
          run: echo "Aquí iría el paso de deploy (rsync/az cli/vercel action...)"
  ```

- Azure DevOps: pipelines de CI/CD (YAML o Classic) para build, test y despliegue integrados con Azure (App Services, Static Web Apps, AKS). Adecuado para organizaciones que usan Azure AD, artefactos privados y control estricto de permisos.

  Ejemplo rápido (conceptual) de pipeline YAML en Azure DevOps:
  ```yaml
  trigger:
    - main

  pool:
    vmImage: 'ubuntu-latest'

  steps:
    - task: NodeTool@0
      inputs:
        versionSpec: '18.x'
    - script: npm ci
    - script: npm run build
    - task: AzureWebApp@1
      inputs:
        appName: 'mi-app'
        package: '$(System.DefaultWorkingDirectory)/build'
  ```

Consejo: elige la plataforma según integración con tu organización (gestión de identidades, secretos, políticas y requisitos de compliance). GitHub Actions y Azure DevOps ofrecen potentes pipelines y opciones para entornos empresariales.
Comandos/flujo típico para Vercel:
```bash
npx vercel login
npx vercel --prod
```


## 40. Buenas Prácticas

- Componentes pequeños y con una sola responsabilidad: favorece pruebas y reutilización. Si un componente crece más de ~150 líneas o tiene múltiples responsabilidades (UI + lógica compleja + fetch), extráela en hooks o subcomponentes.

  Ejemplo: extraer lógica en un hook
  ```jsx
  // useTodos.js
  export function useTodos(){
    const [items, setItems] = useState([])
    useEffect(()=>{ fetch('/api/todos').then(r=>r.json()).then(setItems) }, [])
    const add = todo => setItems(prev => [...prev, todo])
    return { items, add }
  }

  // TodosList.jsx
  function TodosList(){
    const { items, add } = useTodos()
    return (<div>{items.map(t=> <div key={t.id}>{t.text}</div>)}</div>)
  }
  ```

- Tipado/validación: usa TypeScript o `PropTypes` para documentar `props` y evitar errores en tiempo de compilación.

- Tests: escribe tests para la lógica crítica (hooks, reducers) y pruebas de interacción con `React Testing Library`.

- Efectos (`useEffect`): declara dependencias completas y proporciona limpieza (`return`), evita efectos con dependencias vacías cuando no corresponde.

- Mantén la inmutabilidad del estado (no mutar objetos/arrays) para permitir que React detecte cambios por referencia y optimice renderizados.

## 41. Errores Comunes y cómo evitarlos (mutar state, `...prev`, race conditions)

1) Mutar `state` directamente — por qué es malo

Cuando mutas objetos/arrays en lugar de crear nuevas referencias, React puede no detectar cambios y provocar bugs sutiles. Además rompe la previsibilidad y dificulta el undo/redo o time-travel debugging.

Mal (mutación directa):
```js
// items es una referencia: mutarla rompe inmutabilidad
items.push(nuevo)
setItems(items) // React puede ignorar porque la referencia no cambió
```

Bien (inmutable):
```js
setItems(prev => [...prev, nuevo])
// o para objetos:
setState(prev => ({ ...prev, prop: nuevoValor }))
```

2) ¿Qué hace `prev => ...` y por qué usarlo?

`setX(prev => ...)` recibe el valor anterior (`prev`) y devuelve el nuevo. Es crucial cuando la nueva actualización depende del valor anterior o cuando puede haber varias actualizaciones batched o asincrónicas.

Ejemplo típico (contador):
```jsx
const [count, setCount] = useState(0)

// Problema: si llamas esto dos veces seguidas, puede que ambas usen el mismo `count` antiguo
setCount(count + 1)
setCount(count + 1)

// Resultado: count aumenta +1 (no +2) porque ambas lecturas usan el mismo `count` previo

// Solución correcta:
setCount(c => c + 1)
setCount(c => c + 1)
// Resultado: count aumenta +2 porque cada actualización usa el valor más reciente
```

Explicación: React puede agrupar (batch) actualizaciones y aplicar varias en una sola re-renderización; la forma funcional garantiza que cada actualización calcule su nuevo valor en base al estado ya actualizado.

3) Ejemplos más explícitos con objetos y arrays

Actualizar objeto de forma correcta:
```js
setProfile(prev => ({ ...prev, name: 'Nuevo' }))
```

Actualizar array (añadir/remover):
```js
// Añadir
setItems(prev => [...prev, nuevo])

// Remover por id
setItems(prev => prev.filter(i => i.id !== idARemover))

// Actualizar elemento por id
setItems(prev => prev.map(i => i.id === id ? { ...i, done: true } : i))
```

4) Race conditions y operaciones basadas en estado remoto

Si la actualización depende de una respuesta asíncrona o del valor más reciente en el servidor, considera sincronizar mediante efectos, bloquear inputs durante la petición o reconciliar con la respuesta del servidor en lugar de asumir el estado local.

Resumen: evita mutar, usa la forma funcional `setX(prev => ...)` cuando dependes del valor anterior, y maneja las operaciones asíncronas con cuidado para prevenir condiciones de carrera.

## 42. Performance

Herramientas y hooks para optimizar renderizados:
- `useMemo` memoriza valores costosos.
- `useCallback` memoriza funciones para evitar recrearlas y evitar re-renders en dependientes.

Ejemplo:
```js
const valorMemo = useMemo(() => calcularAlgoPesado(data), [data])
const handleClick = useCallback(() => setOpen(o => !o), [])
```

Nota: no abuses de estos hooks; úsalos donde haya evidencia de cuellos de botella.

## 43. Lazy Loading

`React.lazy` permite cargar componentes bajo demanda junto a `Suspense` para mostrar un fallback mientras carga.

Ejemplo:
```jsx
const Page = React.lazy(() => import('./Page'))

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <Page />
    </Suspense>
  )
}
```

## 44. Seguridad

- Valida y sanitiza inputs en cliente y servidor.
- Evita inyectar HTML sin sanitizar (`dangerouslySetInnerHTML`).
- Configura políticas de seguridad (CSP) y HTTPS.
- Maneja correctamente autenticación y tokens (no exponer secretos en el cliente).

Ejemplo simple de validación:
```js
function validarNombre(n){
  return typeof n === 'string' && n.trim().length > 0
}
```

## 45. Accesibilidad (A11y)

Accesibilidad significa que tu app puede ser usada por la mayor cantidad de personas posible, incluidas personas con discapacidades. Puntos clave:
- Usa HTML semántico (`button`, `nav`, `main`, `header`, `label`).
- Asegura foco visible y navegación por teclado (`tabindex`, manejo de `onKeyDown`).
- Añade atributos ARIA sólo cuando el HTML semántico no sea suficiente.
- Mantén contraste suficiente entre texto y fondo (WCAG AA mínimo recomendado).

Ejemplo — etiqueta accesible y control por teclado:
```jsx
function Toggle({ onToggle }){
  return (
    <button onClick={onToggle} aria-pressed="false">Alternar</button>
  )
}
```

Herramientas: axe, Lighthouse, react-axe (dev) y pruebas manuales con teclado y lectores de pantalla.

Más ejemplos y prácticas concretas:

Skip links (enlaces para saltar contenido):
```jsx
<a className="skip-link" href="#main">Saltar al contenido</a>
<header>...</header>
<main id="main">Contenido principal</main>
```

Asociar label a inputs correctamente:
```jsx
<label htmlFor="email">Email</label>
<input id="email" name="email" type="email" />
```

Roles y ARIA sólo cuando sea necesario:
```jsx
<div role="alert">Error: campo requerido</div>
```

Manejo de foco y accesibilidad del keyboard:
```jsx
function Modal({ onClose }){
  useEffect(()=>{ document.getElementById('close').focus() }, [])
  return <button id="close" onClick={onClose}>Cerrar</button>
}
```

Pruebas de accesibilidad con @testing-library/react y axe:
```js
import { render } from '@testing-library/react'
import { axe } from 'jest-axe'
test('accessible', async () => {
  const { container } = render(<App />)
  expect(await axe(container)).toHaveNoViolations()
})
```

## 46. SEO

Para mejorar SEO en aplicaciones React hay varias estrategias:

- SSR (Server-Side Rendering) o SSG (Static Site Generation) para entregar HTML con contenido inicial.
- Metadata correcta (`<title>`, `<meta name="description">`, Open Graph).
- Mapas de sitio (`sitemap.xml`) y archivos `robots.txt`.

Ejemplo: Next.js facilita SSR y la gestión de meta tags con `next/head`.

Prácticas concretas y ejemplos:

Meta tags y Open Graph:
```jsx
// Next.js
import Head from 'next/head'
export default function Page(){
  return (
    <Head>
      <title>Mi sitio</title>
      <meta name="description" content="Descripción..." />
      <meta property="og:title" content="Mi sitio" />
    </Head>
  )
}
```

JSON-LD para datos estructurados:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Mi Sitio",
  "url": "https://example.com"
}
</script>
```

Sitemap y canonical: generar `sitemap.xml` y usar `<link rel="canonical" href="...">` para evitar contenido duplicado.

Pre-render y SSG: para páginas de contenido estático usa SSG (Next.js `getStaticProps`) o generadores estáticos para entregar HTML ya indexable.

Rendimiento y Core Web Vitals: optimiza TTFB, LCP y CLS (imágenes optimizadas, lazy loading, critical CSS).

Herramientas: Google Search Console, Lighthouse, PageSpeed Insights.

## 47. SSR vs CSR

SSR (Server-Side Rendering): el HTML se genera en el servidor. Ventajas: mejor SEO inicial, menor tiempo hasta contenido visible (TTFB). Desventajas: mayor complejidad en infra y caching.
CSR (Client-Side Rendering): el cliente descarga JS y renderiza la UI. Ventajas: experiencia muy interactiva y menor complejidad en servidores; desventajas: peor SEO inicial sin prerendering.

Elección: usar SSR/SSG para páginas públicas y contenido SEO-crítico; usar CSR para dashboards internos o apps muy dinámicas.

Ejemplos prácticos:

Next.js `getServerSideProps` (SSR) para datos por petición:
```js
export async function getServerSideProps(context){
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return { props: { data } }
}
```

Next.js `getStaticProps` (SSG) para contenido estático en build time:
```js
export async function getStaticProps(){
  const res = await fetch('https://api.example.com/posts')
  return { props: { posts: await res.json() } }
}
```

Hydration: el HTML inicial viene del servidor y luego React "hidrata" los event listeners en el cliente; hay que cuidar que la UI renderizada en servidor coincida con la que se espera en cliente.

Caching e ISR: Next.js ofrece ISR (Incremental Static Regeneration) para regenerar páginas estáticas periódicamente.

Tradeoffs resumen: SSR aumenta tiempo de respuesta por request (pero mejora SEO/TTI), CSR reduce carga servidor pero depende más del JS cliente.

## 48. Micro-Frontends

Patrón para dividir una aplicación grande en varios micro-aplicativos independientes. Enfoques:

- Integración en tiempo de ejecución (Module Federation / carga dinámica).
- Integración en build-time (composición durante la compilación).
- Islas/iframes para aislamiento fuerte.

Ventajas: despliegues independientes, equipos aislados. Riesgos: aumento de complejidad, duplicación de dependencias, coordinación de UX.

Patrones y ejemplos:

Module Federation (Webpack) — runtime sharing:
```js
// host webpack.config.js
new ModuleFederationPlugin({
  name: 'host',
  remotes: { mfe1: 'mfe1@https://mfe1.example.com/remoteEntry.js' },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } }
})
```

Carga via runtime (HTTP) y mount points:
```js
// Integrador
const mount = async (el) => {
  const { mount } = await import('https://mfe1.example.com/main.js')
  mount(el)
}
```

Contratos: define una API clara (props/events) para comunicarte entre micro-frontends. Usa eventos custom (`window.dispatchEvent`) o un bus ligero.

Compartir dependencias: configura singletons para `react`/`react-dom` y coordina versiones para evitar conflictos.

Deploy y versionado: cada micro-frontend debe tener su pipeline; documenta breaking changes y APIs públicas.

Casos de uso: grandes plataformas multi-equipo (marketplaces, paneles empresariales con dominios distintos).

## 49. Ecosistema React

React está en el centro de un ecosistema amplio. Herramientas y librerías comunes:
- `react-router` (routing)
- `redux` / `@reduxjs/toolkit` (estado global)
- `vite` / `webpack` (bundlers/dev servers)
- `next` (framework SSR/SSG)
- `react-query` / `tanstack-query` (fetching y caching)
- `storybook` (componentes aislados y documentación)
- `jest` / `react-testing-library` (testing)

Explicación y ejemplos por herramienta/concepto:

`react-query` / `@tanstack/react-query`: maneja fetching, caching, revalidación y sincronización con servidor.
```js
import { useQuery } from '@tanstack/react-query'
function Users(){
  const { data, isLoading } = useQuery(['users'], () => fetch('/api/users').then(r=>r.json()))
  if(isLoading) return <div>Cargando...</div>
  return <ul>{data.map(u=> <li key={u.id}>{u.name}</li>)}</ul>
}
```

`storybook`: crea un entorno para desarrollar y documentar componentes aislados.
Ejemplo: archivo `Button.stories.jsx` que muestra variantes de un botón.

`react-hook-form`: manejo eficiente de formularios con bajo re-render.
```js
import { useForm } from 'react-hook-form'
function Form(){
  const { register, handleSubmit } = useForm()
  return <form onSubmit={handleSubmit(data=>console.log(data))}><input {...register('email')} /></form>
}
```

`zustand` / `recoil`: alternativas ligeras a Redux para estado global más simple.

Styling: `Tailwind CSS` (utility-first), `styled-components` (CSS-in-JS), `Emotion`.

Observabilidad: integrar Sentry/Datadog/RUM para monitoreo y tracing.

Bundling y optimización: `bundle-analyzer`, `source-map-explorer` para entender tamaño y optimizar.

Recomendación: elegir herramientas según el proyecto y el equipo; por ejemplo, `react-query` para fetch intensivo, `react-hook-form` para formularios complejos y `storybook` para componentes compartidos.

## 50. Conclusión

React es una herramienta flexible, madura y con una comunidad grande. Permite construir UIs de forma declarativa y escalar desde prototipos hasta aplicaciones complejas. Aprender su ecosistema (bundlers, routing, fetch, tests y buenas prácticas) facilita pasar de proyectos personales a entornos profesionales.


