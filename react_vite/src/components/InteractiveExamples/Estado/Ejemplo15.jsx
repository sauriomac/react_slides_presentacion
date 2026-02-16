import React, { useState } from 'react';
import { highlightCode } from '../../../utils/syntaxHighlight';

/**
 * Ejemplo 15 - Frameworks Importantes
 * Demuestra: Código específico para Next.js (SSR/SSG), Remix (Loaders/Actions), Gatsby (GraphQL)
 */

const frameworksCodigo = [
  {
    nombre: 'Next.js',
    logo: '▶️',
    enfoque: 'SSR / SSG / API Routes',
    ejemplos: [
      {
        titulo: 'SSR - Server-Side Rendering',
        codigo: `// pages/usuarios.js
export async function getServerSideProps() {
  const res = await fetch('https://api.ejemplo.com/usuarios');
  const usuarios = await res.json();
  
  return {
    props: { usuarios },
    revalidate: 60 // ISR: revalidar cada 60s
  };
}

export default function Usuarios({ usuarios }) {
  return <div>{usuarios.map(u => <h3>{u.nombre}</h3>)}</div>;
}`
      },
      {
        titulo: 'SSG - Static Site Generation',
        codigo: `// pages/post/[id].js
export async function getStaticProps({ params }) {
  const post = await fetch(\`/api/posts/\${params.id}\`);
  
  return {
    props: { post },
    revalidate: 3600 // Regenerar cada hora
  };
}

export async function getStaticPaths() {
  return {
    paths: [{ params: { id: '1' } }],
    fallback: 'blocking'
  };
}

export default function Post({ post }) {
  return <article>{post.contenido}</article>;
}`
      },
      {
        titulo: 'API Routes',
        codigo: `// pages/api/usuarios.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json([
      { id: 1, nombre: 'Juan' },
      { id: 2, nombre: 'María' }
    ]);
  } else if (req.method === 'POST') {
    const nuevoUsuario = req.body;
    res.status(201).json(nuevoUsuario);
  }
}`
      }
    ]
  },
  {
    nombre: 'Remix',
    logo: '🎭',
    enfoque: 'Loaders / Actions / Progressive Enhancement',
    ejemplos: [
      {
        titulo: 'Loader - Cargar datos',
        codigo: `// routes/usuarios.jsx
import { useLoaderData } from '@remix-run/react';

export async function loader() {
  const response = await fetch('https://api.ejemplo.com/usuarios');
  const usuarios = await response.json();
  
  return usuarios;
}

export default function Usuarios() {
  const usuarios = useLoaderData();
  return (
    <div>
      {usuarios.map(u => <h3 key={u.id}>{u.nombre}</h3>)}
    </div>
  );
}`
      },
      {
        titulo: 'Action - Manejar formularios',
        codigo: `// routes/contacto.jsx
import { Form, useActionData } from '@remix-run/react';

export async function action({ request }) {
  if (request.method === 'POST') {
    const formData = await request.formData();
    const email = formData.get('email');
    const mensaje = formData.get('mensaje');
    
    await enviarEmail(email, mensaje);
    return { exito: true };
  }
}

export default function Contacto() {
  const datos = useActionData();
  
  return (
    <Form method="post">
      <input name="email" type="email" required />
      <textarea name="mensaje"></textarea>
      <button type="submit">Enviar</button>
      {datos?.exito && <p>¡Enviado!</p>}
    </Form>
  );
}`
      },
      {
        titulo: 'Nested Routes - Layouts',
        codigo: `// routes/admin.jsx
import { Outlet } from '@remix-run/react';

export async function loader() {
  // Verificar autenticación
  const usuario = await getUsuarioActual();
  if (!usuario?.admin) throw new Response('No autorizado', { status: 401 });
  return usuario;
}

export default function AdminLayout() {
  return (
    <div className="admin-container">
      <nav><a href="/admin/usuarios">Usuarios</a></nav>
      <Outlet /> {/* Subrutas aquí */}
    </div>
  );
}`
      }
    ]
  },
  {
    nombre: 'Gatsby',
    logo: '🟣',
    enfoque: 'Static Generation / GraphQL / Plugins',
    ejemplos: [
      {
        titulo: 'Crear páginas desde GraphQL',
        codigo: `// gatsby-node.js
exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;
  
  const result = await graphql(\`
    query {
      allMarkdownRemark {
        edges {
          node {
            fields { slug }
            frontmatter { title }
          }
        }
      }
    }
  \`);
  
  result.data.allMarkdownRemark.edges.forEach(({ node }) => {
    createPage({
      path: node.fields.slug,
      component: require.resolve('./src/templates/blog.js'),
      context: { slug: node.fields.slug }
    });
  });
}`
      },
      {
        titulo: 'Query GraphQL en página',
        codigo: `// src/pages/blog.js
import { graphql } from 'gatsby';

export const query = graphql\`
  query {
    allMarkdownRemark {
      edges {
        node {
          frontmatter {
            title
            date
          }
          html
        }
      }
    }
  }
\`;

export default function Blog({ data }) {
  return (
    <div>
      {data.allMarkdownRemark.edges.map(({ node }) => (
        <article key={node.frontmatter.title}>
          <h2>{node.frontmatter.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: node.html }} />
        </article>
      ))}
    </div>
  );
}`
      },
      {
        titulo: 'Plugins - Integración CMS',
        codigo: `// gatsby-config.js
module.exports = {
  plugins: [
    {
      resolve: 'gatsby-source-contentful',
      options: {
        spaceId: process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN
      }
    },
    {
      resolve: 'gatsby-plugin-image'
    },
    'gatsby-plugin-offline'
  ]
}`
      }
    ]
  }
];

function Ejemplo15() {
  const [frameworkIdx, setFrameworkIdx] = useState(0);
  const [ejemploIdx, setEjemploIdx] = useState(0);

  const fw = frameworksCodigo[frameworkIdx];
  const ejemplo = fw.ejemplos[ejemploIdx];

  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid #ff00ff',
      borderRadius: '8px',
      padding: '1.5rem',
      marginTop: '1.5rem',
      fontFamily: 'monospace'
    }}>
      <h3 style={{ marginTop: 0, color: '#ff00ff' }}>
        Demuestra: Frameworks Importantes con Código Real
      </h3>

      <div style={{
        backgroundColor: '#1e1e2e',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #ff00ff',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.75rem'
      }}>
        {frameworksCodigo.map((f, idx) => (
          <button
            key={idx}
            onClick={() => {
              setFrameworkIdx(idx);
              setEjemploIdx(0);
            }}
            style={{
              padding: '1rem',
              backgroundColor: frameworkIdx === idx ? '#ff00ff' : '#2d2d44',
              color: frameworkIdx === idx ? '#000' : '#fff',
              border: '2px solid #ff00ff',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            {f.logo} {f.nombre}
          </button>
        ))}
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1.5rem',
        borderRadius: '6px',
        marginBottom: '1.5rem',
        border: '1px solid #00ffff'
      }}>
        <div style={{
          padding: '1rem',
          backgroundColor: '#1e1e2e',
          borderRadius: '6px',
          marginBottom: '1.5rem',
          borderLeft: '4px solid #00ffff'
        }}>
          <h2 style={{ margin: '0 0 0.5rem 0', color: '#00ffff' }}>
            {fw.nombre}
          </h2>
          <p style={{ margin: 0, color: '#00ff88', fontWeight: 'bold' }}>
            Enfoque: {fw.enfoque}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.5rem',
          marginBottom: '1.5rem'
        }}>
          {fw.ejemplos.map((ej, idx) => (
            <button
              key={idx}
              onClick={() => setEjemploIdx(idx)}
              style={{
                padding: '0.75rem',
                backgroundColor: ejemploIdx === idx ? '#00ff88' : '#1e1e2e',
                color: ejemploIdx === idx ? '#000' : '#fff',
                border: '1px solid #00ff88',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              {ej.titulo.split(' - ')[0]}
            </button>
          ))}
        </div>

        <div style={{
          backgroundColor: '#1e1e2e',
          padding: '1.5rem',
          borderRadius: '6px',
          border: '1px solid #ff00ff',
          overflow: 'auto',
          maxHeight: '400px'
        }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#ffaa00' }}>
            {ejemplo.titulo}
          </h4>
          <pre
            style={{
              margin: 0,
              color: '#fff',
              fontSize: '0.85rem',
              lineHeight: '1.4'
            }}
            dangerouslySetInnerHTML={{
              __html: highlightCode(ejemplo.codigo)
            }}
          />
        </div>
      </div>

      <div style={{
        backgroundColor: '#2d2d44',
        padding: '1rem',
        borderRadius: '6px',
        fontSize: '0.85rem',
        color: '#fff',
        lineHeight: '1.6'
      }}>
        <p style={{ margin: '0 0 0.5rem 0', color: '#00ff88', fontWeight: 'bold' }}>
          Diferencias clave:
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
          <li><span style={{ color: '#ff00ff' }}>Next.js</span>: SSR/SSG/API en mismo lugar, Vercel optimizado</li>
          <li><span style={{ color: '#ff00ff' }}>Remix</span>: Loaders/Actions para datos, progressive enhancement, nested routes</li>
          <li><span style={{ color: '#ff00ff' }}>Gatsby</span>: GraphQL + generación estática, plugins para todo, CMS-first</li>
        </ul>
      </div>
    </div>
  );
}

export default Ejemplo15;
