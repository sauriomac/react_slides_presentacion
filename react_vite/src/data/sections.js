// Contenido completo - 50 secciones del guía React
export const allSections = [
  {
    id: 1,
    title: "1. Etimología de React",
    description: "React proviene del verbo inglés 'To React' = Reaccionar. La interfaz responde automáticamente a los cambios de datos.",
    codeExample: "setContador(contador + 1)"
  },
  {
    id: 2,
    title: "2. ¿Qué es React?",
    description: "React es una librería de JavaScript para construir interfaces de usuario mediante componentes. Es declarativa, basada en componentes y usa un Virtual DOM para optimizar actualizaciones.",
    codeExample: `function Saludo({ nombre }) {
  return <h1>Hola {nombre}</h1>
}`
  },
  {
    id: 3,
    title: "3. ¿Qué Trae React?",
    description: "JSX - sintaxis que mezcla JavaScript y HTML. Hooks - funciones para usar estado en componentes funcionales (useState, useEffect, useReducer, etc.). Componentes - piezas reutilizables de UI. Virtual DOM - representación ligera para optimizar cambios. Router - navegación cliente. Estado global - compartir datos. Cliente HTTP - consumir APIs.",
    codeExample: `import { useState, useEffect } from 'react'
function Contador(){
  const [c, setC] = useState(0)
  useEffect(()=>{ document.title = \`Contador \${c}\` }, [c])
  return <button onClick={()=> setC(n => n + 1)}>+{c}</button>
}`
  },
  {
    id: 4,
    title: "4. ¿Qué es una Librería?",
    description: "JavaScript es el lenguaje base de React. Es dinámico, con prototipos y compatible con navegadores. Con ES6+ dispones de sintaxis moderna (arrow functions, destructuring, async/await) muy usada en React.",
    codeExample: `const sumar = (a, b) => a + b
async function fetchData(url) {
  const res = await fetch(url)
  return res.json()
}`
  },
  {
    id: 5,
    title: "5. Componentes",
    description: "Los componentes son las unidades básicas de React. Pueden ser funcionales (hooks) o de clase (menos comunes). Cada componente recibe props y puede tener state local. Se recomiendan componentes pequeños con una única responsabilidad.",
    codeExample: `function Tarjeta({ titulo, children }) {
  return (
    <article className="tarjeta">
      <h3>{titulo}</h3>
      <div>{children}</div>
    </article>
  )
}`
  },
  {
    id: 6,
    title: "6. JSX",
    description: "JSX es una sintaxis que permite escribir elementos parecidos a HTML dentro de JavaScript. Es azúcar sintáctico que se transpila a llamadas a React.createElement o al runtime de JSX.",
    codeExample: `const nombre = "Ana"
return (
  <div>
    <h1>Hola {nombre}</h1>
    {nombre && <p>Bienvenida, {nombre}!</p>}
  </div>
)`
  },
  {
    id: 7,
    title: "7. Props",
    description: "Props son los parámetros que el padre pasa al componente hijo. Son inmutables desde la perspectiva del componente receptor. Si se necesita cambiar el dato, el padre debe manejar el estado.",
    codeExample: `function Saludo({ nombre = 'Invitado', children }) {
  return (
    <div>
      <h1>Hola {nombre}</h1>
      {children}
    </div>
  )
}
// Uso
<Saludo nombre="Pedro"><p>Mensaje extra</p></Saludo>`
  },
  {
    id: 8,
    title: "8. State",
    description: "State son los datos locales que un componente controla. Al cambiar, provocan una re-renderización. En componentes funcionales se usan hooks como useState. Las actualizaciones son asincrónicas.",
    codeExample: `function ContadorSeguro() {
  const [count, setCount] = useState(0)
  const incrementar = () => setCount(c => c + 1)
  return <button onClick={incrementar}>Contador: {count}</button>
}`
  },
  {
    id: 9,
    title: "9. Hooks",
    description: "Los hooks son funciones que permiten usar estado y otras características en componentes funcionales. Reglas clave: solo llamar en el nivel superior y desde funciones de React.",
    codeExample: `import { useState, useEffect } from 'react'

function EjemploEfecto() {
  const [texto, setTexto] = useState('')
  useEffect(() => {
    console.log('Componente montado o texto cambió:', texto)
  }, [texto])
  return <input value={texto} onChange={e => setTexto(e.target.value)} />
}`
  },
  {
    id: 10,
    title: "10. Custom Hooks",
    description: "Los custom hooks son funciones JavaScript que reutilizan lógica de React. Permiten extraer lógica de componentes y compartirla. Deben comenzar con 'use' (convención) y llamar a otros hooks internamente.",
    codeExample: `import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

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
}`
  },
  {
    id: 11,
    title: "11. Estructura de Carpetas",
    description: "Una estructura común y minimalista para proyectos React incluye carpetas para componentes reutilizables, páginas/vistas, custom hooks, servicios de API, estilos globales y utilidades.",
    codeExample: `src/
 ├─ components/   # Componentes reutilizables (Header, Button, Card...)
 ├─ pages/        # Vistas o rutas (Home, About, Dashboard)
 ├─ hooks/        # Custom hooks (useAuth, useLocalStorage)
 ├─ services/     # Lógica de acceso a APIs (apiClient, authService)
 ├─ styles/       # Variables globales y utilidades CSS
 ├─ App.jsx       # Componente raíz
 └─ main.jsx      # Punto de entrada`
  },
  {
    id: 12,
    title: "12. Virtual DOM",
    description: "El Virtual DOM es una representación ligera en memoria del DOM real. React lo usa para calcular diffs y aplicar solo los cambios necesarios, minimizando operaciones costosas en el navegador.",
    codeExample: `// Flujo del Virtual DOM:
// 1. Cambias estado con setState o useState
// 2. React renderiza una nueva versión virtual en memoria
// 3. React compara (diff) el VDOM anterior con el nuevo
// 4. React identifica qué nodos cambiaron
// 5. React aplica solo esos cambios al DOM real
// 6. El navegador repinta/reflow solo las partes afectadas`
  },
  {
    id: 13,
    title: "13. Versiones de React",
    description: "React ha evolucionado significativamente: React 16.0 (Fiber), React 16.8 (Hooks revolucionó el desarrollo), React 17 (compatibilidad), React 18 (concurrencia y Suspense), React 19 (Actions y mejoras de formularios).",
    codeExample: `// React 16.8 - Hooks revolucionó el desarrollo
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`
  },
  {
    id: 14,
    title: "14. Frameworks sobre React",
    description: "Los frameworks sobre React añaden capas: enrutamiento integrado, SSR/SSG, API routes, optimizaciones automáticas. Responden preguntas que React deja al desarrollador.",
    codeExample: `// React puro - configuras todo manualmente
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Framework (Next.js) - basado en archivos
// pages/index.jsx → / 
// pages/about.jsx → /about`
  },
  {
    id: 15,
    title: "15. Frameworks Importantes",
    description: "Next.js - enrutamiento por archivos, SSR/SSG, API routes. Remix - enfoque en carga de datos y rendimiento. Gatsby - generador de sitios estáticos, ideal para blogs.",
    codeExample: `// Next.js ejemplo
export default function Home() {
  return <h1>Bienvenido a Next.js</h1>
}`
  },
  {
    id: 16,
    title: "16. useEffect",
    description: "useEffect sirve para ejecutar efectos secundarios: peticiones, suscripciones, timers, limpieza. Array de dependencias controla cuándo se ejecuta. Retorna función de limpieza.",
    codeExample: `import { useEffect, useState } from 'react'

function Usuarios() {
  const [users, setUsers] = useState([])
  useEffect(() => {
    let mounted = true
    fetch('/api/users')
      .then(r => r.json())
      .then(data => mounted && setUsers(data))
    return () => { mounted = false }
  }, []) // []: solo al montar
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}`
  },
  {
    id: 17,
    title: "17. Mutadores de Estado",
    description: "Nunca mutes directamente el state. En su lugar, crea copias inmutables usando spread, métodos que devuelven nuevas referencias o actualizadores funcionales.",
    codeExample: `// Incorrecto (muta directamente)
const obj = state.obj
obj.count = 5
setState({ ...state })

// Correcto (inmutable)
setState(prev => ({
  ...prev,
  obj: { ...prev.obj, count: 5 }
}))

// Para arrays
setItems(prev => [...prev, nuevoItem])`
  },
  {
    id: 18,
    title: "18. Redux",
    description: "Redux es una solución para estado global con un flujo predecible: acciones → reducers → store. Recomendado usar Redux Toolkit para reducir boilerplate.",
    codeExample: `import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: 0,
  reducers: {
    increment: state => state + 1,
    decrement: state => state - 1
  }
})

export const { increment, decrement } = counterSlice.actions`
  },
  {
    id: 19,
    title: "19. Redux sin Redux - Context API + useReducer",
    description: "Replicar el patrón Redux usando solo React: Context API para compartir estado global y useReducer para manejar acciones. Alternativa ligera sin dependencias externas.",
    codeExample: `const GlobalContext = createContext()

function globalReducer(state, action) {
  switch(action.type) {
    case 'INCREMENT': return {...state, counter: state.counter + 1}
    default: return state
  }
}

function GlobalProvider({children}) {
  const [state, dispatch] = useReducer(globalReducer, {counter: 0})
  return <GlobalContext.Provider value={{state, dispatch}}>{children}</GlobalContext.Provider>
}`
  },
  {
    id: 20,
    title: "20. JavaScript vs TypeScript",
    description: "JavaScript es flexible, dinámico y rápido de aprender. El ecosistema moderno (ES6+) aporta sintaxis que facilita React: promesas/async, módulos, arrow functions. TypeScript aporta tipado estático opcional, mejorando mantenibilidad y autocompletado. Recomendado en proyectos medianos/grandes.",
    codeExample: `// JavaScript
const arrow = () => {}
const [a, b] = array
const { prop } = object

// TypeScript
type Usuario = { id: number; name: string }
let edad: number = 20
function saludar(u: Usuario) { return \`Hola \${u.name}\` }`
  },
  {
    id: 21,
    title: "21. Herramientas Necesarias",
    description: "Node.js (entorno runtime y npm), npm/pnpm/yarn (gestor de paquetes), VS Code (editor), navegador moderno con dev tools.",
    codeExample: `# Instalación típica
node --version
npm --version
npm install -g npm`
  },
  {
    id: 22,
    title: "22. Flujo de Desarrollo",
    description: "Flujo típico: crear proyecto → diseñar componentes → implementar estado local/global → añadir rutas → integrar APIs → tests y optimizaciones → build y deploy.",
    codeExample: `1. npm create vite@latest mi-app
2. npm install
3. npm run dev
4. Diseñar componentes
5. npm run build`
  },
  {
    id: 23,
    title: "23. Vite",
    description: "Vite es una herramienta moderna para desarrollo con servidor ultrarrápido y build basado en esbuild/rollup. Opción recomendada para proyectos React nuevos.",
    codeExample: `npm create vite@latest mi-app -- --template react
cd mi-app
npm install
npm run dev    # Inicio instantáneo
npm run build  # Build optimizado`
  },
  {
    id: 24,
    title: "24. Funciones de Vite",
    description: "Dev Server con recarga rápida. HMR (Hot Module Replacement) - actualiza módulos sin recargar. Build producción con Rollup para bundles optimizados.",
    codeExample: `npm run dev    # dev server con HMR
npm run build  # build optimizado`
  },
  {
    id: 25,
    title: "25. Babel",
    description: "Babel es un transpilador que permite usar sintaxis JS moderna transformándola a código compatible con navegadores antiguos. En setups modernos Vite asume parte de este rol.",
    codeExample: `// Código ESNext
const fn = () => {}

// Babel lo transpila si es necesario`
  },
  {
    id: 26,
    title: "26. Resumen Conceptual",
    description: "React: UIs declarativas con componentes. Vite/ESBuild: herramientas rápidas. Redux/Context: estado global. TypeScript: tipado para seguridad.",
    codeExample: `// Conceptos clave integrados
const [state, setState] = useState(0)  // State
useEffect(() => {}, [])               // Effects
<Component prop={value} />             // Props`
  },
  {
    id: 27,
    title: "27. ESBuild",
    description: "ESBuild es un bundler escrito en Go extremadamente rápido. Vite lo usa para acelerar transformaciones en modo dev. No reemplaza Rollup para optimizaciones de producción.",
    codeExample: `// Vite usa esbuild en dev para transpilar TS/JS muy rápido`
  },
  {
    id: 28,
    title: "28. Rollup",
    description: "Rollup es un empaquetador para crear bundles optimizados, especialmente para librerías. Genera paquetes con tree-shaking efectivo y soporta múltiples formatos (ESM, CJS, UMD).",
    codeExample: `// Vite usa Rollup en build para generar bundle final optimizado`
  },
  {
    id: 29,
    title: "29. Tree Shaking",
    description: "Tree shaking es la eliminación de código no usado durante el bundle. Funciona mejor con módulos ES. Para aprovecharlo, usa exports nombrados y evita side-effects globales.",
    codeExample: `// utils.js
export function usada() { }
export function noUsada() { }

// Si solo importas usada, el bundler elimina noUsada
import { usada } from './utils'`
  },
  {
    id: 30,
    title: "30. HMR (Hot Module Replacement)",
    description: "HMR permite actualizar módulos en caliente sin recargar la página, manteniendo el estado. Esto acelera desarrollo y mejora experiencia al ajustar UI.",
    codeExample: `// Al editar estilos o componentes:
// - Cambios aparecen instantáneamente
// - Estado de la app se mantiene
// - Perfecto para iteración rápida`
  },
  {
    id: 31,
    title: "31. DOM vs Virtual DOM",
    description: "DOM real: estructura manipulable por el navegador, operaciones costosas. Virtual DOM: representación ligera en memoria usada por React. Flujo: estado → VDOM → diff → DOM real.",
    codeExample: `// React optimiza cambios:
// 1. Cambio de estado
// 2. Virtual DOM se actualiza
// 3. React compara y detecta diferencias
// 4. Solo los nodos que cambiaron se actualizan`
  },
  {
    id: 32,
    title: "32. SPA (Single Page Application)",
    description: "Aplicación que carga una sola página HTML y maneja navegación en cliente. Ventajas: experiencia fluida, control total. Desventajas: SEO inicial (se mitiga con SSR/SSG).",
    codeExample: `import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
      </Routes>
    </BrowserRouter>
  )
}`
  },
  {
    id: 33,
    title: "33. Routing",
    description: "El enrutamiento en SPAs mapea rutas URL a componentes. react-router es la solución más popular. Permite obtener parámetros y navegar programáticamente.",
    codeExample: `import { useParams, useNavigate } from 'react-router-dom'

function Perfil(){
  const { id } = useParams()
  const nav = useNavigate()
  return (
    <div>
      <h2>Perfil {id}</h2>
      <button onClick={() => nav(-1)}>Volver</button>
    </div>
  )
}`
  },
  {
    id: 34,
    title: "34. API y Fetch",
    description: "Fetch es la API nativa para peticiones HTTP. Usa async/await. Maneja errores y estados (loading/error) para UX correcta.",
    codeExample: `async function obtenerUsuarios() {
  try {
    const res = await fetch('/api/users')
    if (!res.ok) throw new Error('Error en petición')
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
    throw err
  }
}`
  },
  {
    id: 35,
    title: "35. Axios",
    description: "Axios es una librería popular para peticiones HTTP con API más cómoda que fetch: interceptores, timeouts, transformaciones.",
    codeExample: `import axios from 'axios'

async function obtenerUsuarios() {
  try {
    const { data } = await axios.get('/api/users')
    return data
  } catch (err) {
    console.error(err)
  }
}

// Interceptors para headers globales
axios.interceptors.request.use(config => {
  config.headers.Authorization = \`Bearer \${token}\`
  return config
})`
  },
  {
    id: 36,
    title: "36. Context API",
    description: "Context API permite compartir datos entre componentes sin prop-drilling. Ideal para temas, usuario autenticado, configuraciones globales.",
    codeExample: `const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>
}

function Perfil() {
  const { user } = useContext(AuthContext)
  return <div>{user ? user.name : 'No autenticado'}</div>
}`
  },
  {
    id: 37,
    title: "37. useReducer",
    description: "useReducer es útil para lógica de estado compleja o cuando actualizaciones dependen de acciones explícitas (similar a Redux pero local).",
    codeExample: `function reducer(state, action) {
  switch(action.type) {
    case 'increment': return { count: state.count + 1 }
    case 'decrement': return { count: state.count - 1 }
    default: return state
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 })`
  },
  {
    id: 38,
    title: "38. Testing",
    description: "Testing en React combina Jest (runner/assertions) y React Testing Library (pruebas enfocadas en comportamiento).",
    codeExample: `import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contador from './Contador'

test('incrementa contador', async () => {
  render(<Contador />)
  const btn = screen.getByRole('button', { name: /incrementar/i })
  await userEvent.click(btn)
  expect(screen.getByText(/contador: 1/i)).toBeInTheDocument()
})`
  },
  {
    id: 39,
    title: "39. Deploy",
    description: "Opciones de deploy: GitHub Pages (estáticos), GitHub Actions (CI/CD), Azure DevOps (pipelines empresariales), Vercel (especializado en Next.js).",
    codeExample: `// GitHub Actions simple
name: Deploy
on: [push]
jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci && npm run build`
  },
  {
    id: 40,
    title: "40. Buenas Prácticas",
    description: "Componentes pequeños con una sola responsabilidad. Tipado/validación con TypeScript o PropTypes. Tests para lógica crítica. Usa useEffect correctamente. Mantén inmutabilidad del estado.",
    codeExample: `// Componente pequeño y enfocado
function TodoItem({ todo, onDelete }) {
  return (
    <li>
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>Eliminar</button>
    </li>
  )
}`
  },
  {
    id: 41,
    title: "41. Errores Comunes y cómo evitarlos",
    description: "Mutar state directamente es malo - React no detecta cambios. Usa forma funcional setX(prev => ...) cuando depende del valor anterior. Cuida race conditions en operaciones asincrónicas.",
    codeExample: `// Mal - mutación directa
items.push(nuevo)
setItems(items)  // React puede ignorar

// Bien - inmutable
setItems(prev => [...prev, nuevo])

// Bien - forma funcional para actualizaciones dependientes
setCount(c => c + 1)
setCount(c => c + 1)  // Ambas +1 se aplican correctamente`
  },
  {
    id: 42,
    title: "42. Performance",
    description: "useMemo memoriza valores costosos. useCallback memoriza funciones para evitar recrearlas. Evita abusar - usa donde haya evidencia de cuellos de botella.",
    codeExample: `const valorMemo = useMemo(() => calcularAlgoPesado(data), [data])
const handleClick = useCallback(() => setOpen(o => !o), [])`
  },
  {
    id: 43,
    title: "43. Lazy Loading",
    description: "React.lazy permite cargar componentes bajo demanda con Suspense para mostrar fallback mientras carga.",
    codeExample: `const Page = React.lazy(() => import('./Page'))

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <Page />
    </Suspense>
  )
}`
  },
  {
    id: 44,
    title: "44. Seguridad",
    description: "Valida y sanitiza inputs en cliente y servidor. Evita dangerouslySetInnerHTML sin sanitizar. Configura CSP y HTTPS. Maneja autenticación correctamente sin exponer secretos.",
    codeExample: `function validarNombre(n){
  return typeof n === 'string' && n.trim().length > 0
}`
  },
  {
    id: 45,
    title: "45. Accesibilidad (A11y)",
    description: "Usa HTML semántico (button, nav, main, label). Asegura foco visible y navegación por teclado. Añade ARIA solo si es necesario. Mantén contraste suficiente.",
    codeExample: `// Accesible
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// Botón accesible
<button onClick={onToggle} aria-pressed="false">Alternar</button>`
  },
  {
    id: 46,
    title: "46. SEO",
    description: "SSR/SSG para entregar HTML con contenido inicial. Meta tags correctas (title, description, Open Graph). Sitemap y robots.txt. JSON-LD para datos estructurados.",
    codeExample: `// Meta tags
<head>
  <title>Mi sitio</title>
  <meta name="description" content="Descripción..." />
  <meta property="og:title" content="Mi sitio" />
</head>

// Canonical para evitar duplicados
<link rel="canonical" href="https://example.com/page" />`
  },
  {
    id: 47,
    title: "47. SSR vs CSR",
    description: "SSR (Server-Side Rendering): HTML en servidor, mejor SEO inicial. CSR (Client-Side Rendering): cliente descarga JS y renderiza. Elección según necesidad.",
    codeExample: `// Next.js getServerSideProps (SSR)
export async function getServerSideProps(context){
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  return { props: { data } }
}

// Next.js getStaticProps (SSG)
export async function getStaticProps(){
  const res = await fetch('https://api.example.com/posts')
  return { props: { posts: await res.json() } }
}`
  },
  {
    id: 48,
    title: "48. Micro-Frontends",
    description: "Patrón para dividir app grande en micro-aplicativos independientes. Enfoques: integración en runtime (Module Federation), build-time, islas/iframes.",
    codeExample: `// Module Federation (Webpack)
new ModuleFederationPlugin({
  name: 'host',
  remotes: { mfe1: 'mfe1@https://mfe1.example.com/remoteEntry.js' },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } }
})`
  },
  {
    id: 49,
    title: "49. Ecosistema React",
    description: "Herramientas comunes: react-router (routing), redux/Toolkit (estado), vite (dev), next (framework), react-query (fetch/cache), storybook (componentes), jest/RTL (testing).",
    codeExample: `// react-query - manejo potente de fetching
import { useQuery } from '@tanstack/react-query'
function Users(){
  const { data, isLoading } = useQuery(['users'], () => 
    fetch('/api/users').then(r => r.json()))
  if(isLoading) return <div>Cargando...</div>
  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>
}`
  },
  {
    id: 50,
    title: "50. Conclusión",
    description: "React es una herramienta flexible, madura y con comunidad grande. Permite construir UIs declarativas y escalar desde prototipos a aplicaciones complejas. Aprender su ecosistema (bundlers, routing, fetch, tests, prácticas) facilita pasar de proyectos personales a entornos profesionales.",
    codeExample: `// React es la base de un ecosistema robusto:
// UI → Componentes → Estado → Routing → APIs → Deploy
// Con React, tienes control y flexibilidad.`
  }
];

export default allSections;
