import { useState, useEffect } from "react";

export default function KomponentySerwerowe() {
  const [tab, setTab] = useState("czym-jest");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tab === "demo-fetch") {
      setLoading(true);
      fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
        .then(r => r.json())
        .then(data => {
          setPosts(data);
          setLoading(false);
        });
    }
  }, [tab]);

  const s = {
    container: { backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '30px', fontFamily: 'system-ui, sans-serif' },
    h1: { fontSize: '28px', fontWeight: '700', color: '#1a1a2e', textAlign: 'center', marginBottom: '24px' },
    h2: { fontSize: '22px', fontWeight: '600', color: '#1a1a2e', marginBottom: '16px', marginTop: '20px' },
    tabs: { display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' },
    tab: (active) => ({ padding: '10px 18px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: active ? '600' : '400', background: active ? '#0d6efd' : '#fff', color: active ? '#fff' : '#333', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }),
    content: { background: 'white', padding: '28px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    codeBlock: { backgroundColor: '#2d2d2d', color: '#f8f8f2', padding: '12px', borderRadius: '4px', fontSize: '11px', overflow: 'auto', marginTop: '12px', fontFamily: 'monospace', lineHeight: '1.4', maxHeight: '300px' },
    card: { border: '1px solid #ddd', padding: '16px', borderRadius: '6px', backgroundColor: '#f9f9f9', marginTop: '12px' },
    list: { marginLeft: '20px', marginTop: '12px' },
    listItem: { marginBottom: '8px', lineHeight: '1.6', fontSize: '13px', color: '#333' },
    table: { width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginTop: '16px' },
    th: { background: '#f0f2f5', padding: '10px', textAlign: 'left', fontWeight: '600', borderBottom: '2px solid #ddd', fontSize: '12px' },
    td: { padding: '10px', borderBottom: '1px solid #ddd', fontSize: '12px' },
    badge: (color) => ({ display: 'inline-block', padding: '4px 8px', borderRadius: '3px', fontSize: '11px', fontWeight: '500', backgroundColor: color, color: '#fff' }),
    example: { backgroundColor: '#f0f7ff', border: '1px solid #b3d9ff', padding: '12px', borderRadius: '4px', marginTop: '12px', fontSize: '12px' },
  };

  const renderCzymJest = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Czym są React Server Components (RSC)?</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        React Server Components to komponenty renderowane na <strong>serwerze</strong>, a nie w przeglądarce użytkownika. Jest to domyślne zachowanie w Next.js App Router.
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Przepływ danych</h3>

      <div style={s.codeBlock}>
{`Użytkownik → Serwer (renderuje React) → HTML → Przeglądarka (wyświetla) + hydration

Kroki:
1. Użytkownik przychodzi na stronę
2. Serwer renderuje komponent React na HTML
3. Serwer wysyła gotowy HTML
4. Przeglądarka wyświetla HTML NATYCHMIAST
5. React "przyczepia" event listenery (hydration)`}
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Server vs Client Component</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '12px' }}>
        <div style={s.card}>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#27ae60', marginBottom: '8px' }}>SERVER COMPONENT (domyślny)</div>
          <div style={s.codeBlock}>
{`// app/page.tsx
export default async function Page() {
  const data = await fetch('/api/data');
  return <div>{data}</div>;
}`}
          </div>
          <ul style={s.list}>
            <li style={s.listItem}>✓ Renderowany na serwerze</li>
            <li style={s.listItem}>✓ Async/await</li>
            <li style={s.listItem}>✓ Bezpieczne API keys</li>
            <li style={s.listItem}>✗ Brak useState, useEffect</li>
          </ul>
        </div>

        <div style={s.card}>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#0d6efd', marginBottom: '8px' }}>CLIENT COMPONENT (opt-in)</div>
          <div style={s.codeBlock}>
{`'use client';
import { useState } from 'react';

export default function Component() {
  const [count, setCount] = useState(0);
  return <button>{count}</button>;
}`}
          </div>
          <ul style={s.list}>
            <li style={s.listItem}>✓ useState, useEffect</li>
            <li style={s.listItem}>✓ Event handlery</li>
            <li style={s.listItem}>✓ Interaktywny</li>
            <li style={s.listItem}>✗ Brak async/await</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderOgraniczenia = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Ograniczenia Server Components</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        Server Components <strong>nie mogą</strong> używać funkcji wymagających klienta.
      </div>

      <table style={s.table}>
        <thead>
          <tr style={{ background: '#f0f2f5' }}>
            <th style={s.th}>Funkcja</th>
            <th style={s.th}>Status</th>
            <th style={s.th}>Powód</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={s.td}>useState, useReducer</td>
            <td style={s.td}><span style={s.badge('#e74c3c')}>❌ Zabronione</span></td>
            <td style={s.td}>Wymagają klienta</td>
          </tr>
          <tr style={{ background: '#f9f9f9' }}>
            <td style={s.td}>useEffect, useLayoutEffect</td>
            <td style={s.td}><span style={s.badge('#e74c3c')}>❌ Zabronione</span></td>
            <td style={s.td}>Wymagają klienta</td>
          </tr>
          <tr>
            <td style={s.td}>Event handlery (onClick)</td>
            <td style={s.td}><span style={s.badge('#e74c3c')}>❌ Zabronione</span></td>
            <td style={s.td}>Wymagają klienta</td>
          </tr>
          <tr style={{ background: '#f9f9f9' }}>
            <td style={s.td}>localStorage, sessionStorage</td>
            <td style={s.td}><span style={s.badge('#e74c3c')}>❌ Zabronione</span></td>
            <td style={s.td}>Serwer ich nie ma</td>
          </tr>
          <tr>
            <td style={s.td}>window, document (Browser APIs)</td>
            <td style={s.td}><span style={s.badge('#e74c3c')}>❌ Zabronione</span></td>
            <td style={s.td}>Serwer je nie ma</td>
          </tr>
          <tr style={{ background: '#f9f9f9' }}>
            <td style={s.td}>async/await, fetch</td>
            <td style={s.td}><span style={s.badge('#27ae60')}>✅ OK</span></td>
            <td style={s.td}>Możesz używać</td>
          </tr>
          <tr>
            <td style={s.td}>Bezpośredni dostęp do DB</td>
            <td style={s.td}><span style={s.badge('#27ae60')}>✅ OK</span></td>
            <td style={s.td}>Bezpośrednio na serwerze</td>
          </tr>
          <tr style={{ background: '#f9f9f9' }}>
            <td style={s.td}>API Keys (env variables)</td>
            <td style={s.td}><span style={s.badge('#27ae60')}>✅ OK</span></td>
            <td style={s.td}>Ukryte na serwerze</td>
          </tr>
        </tbody>
      </table>

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '20px' }}>Typowy błąd</h3>

      <div style={s.codeBlock}>
{`// ❌ BŁĄD — Server Component nie może mieć stanu
export default async function Counter() {
  const [count, setCount] = useState(0); // ❌ BŁĄD!
  return <button>{count}</button>;
}

// ✅ POPRAWNIE — Utwórz Client Component
'use client';
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button>{count}</button>;
}

// Użyj w Server Component
export default async function Page() {
  return <Counter />;
}`}
      </div>
    </div>
  );

  const renderKorzysci = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Korzyści Server Components</h2>

      <div style={{ marginTop: '16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>1. Mniejszy JavaScript bundle</h3>
        <div style={s.example}>
          Ponieważ komponenty są renderowane na serwerze, kod nigdy się nie wysyła do przeglądarki. To oznacza mniejszy plik JavaScript i szybsze ładowanie.
        </div>
        <div style={s.codeBlock}>
{`// Server Component — kod nie idzie do przeglądarki
async function PageWithData() {
  const data = await fetch('/api/secret-data').then(r => r.json());
  return <div>{data}</div>;
}

// Bundle JS jest MNIEJSZY, bo tego kodu nie ma w przeglądarce`}
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>2. Bezpieczeństwo — API Keys ukryte</h3>
        <div style={s.example}>
          API keys pozostają na serwerze i nigdy nie trafiają do przeglądarki. Znacznie bezpieczniej!
        </div>
        <div style={s.codeBlock}>
{`// ✅ BEZPIECZNE — API key na serwerze
async function Page() {
  const data = await fetch('/api/data', {
    headers: {
      'Authorization': \`Bearer \${process.env.API_KEY}\`
    }
  }).then(r => r.json());
  return <div>{data}</div>;
}

// ❌ NIEBEZPIECZNE — API key w przeglądarce!
// 'use client';
// const data = fetch(..., {
//   headers: {
//     'Authorization': \`Bearer \${process.env.API_KEY}\`
//   }
// });`}
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>3. SEO — HTML gotowy dla wyszukiwarek</h3>
        <div style={s.example}>
          Przeglądarka i wyszukiwarki widzą pełny HTML ze wszystkimi danymi. Idealnie dla SEO!
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e' }}>4. Wydajność — mniej JavaScript</h3>
        <div style={s.example}>
          W tradycyjnym React SPA wysyłasz cały kod do przeglądarki. W Next.js z Server Components wysyłasz tylko HTML i mały JavaScript do hydration.
        </div>
      </div>
    </div>
  );

  const renderDemo = () => (
    <div style={s.content}>
      <h2 style={s.h2}>Demo — Fetch danych na serwerze</h2>

      <div style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
        To jest symulacja Server Component, który pobiera posty z JSONPlaceholder. W rzeczywistym projekcie Next.js, fetch byłby wykonany na serwerze w Server Component.
      </div>

      <button onClick={() => setTab('demo-fetch')} style={{ ...s.tab(false), marginBottom: '20px' }}>
        {loading ? 'Pobieranie...' : 'Pobierz posty'}
      </button>

      {loading && <div style={{ textAlign: 'center', color: '#0d6efd', padding: '20px' }}>Ładowanie danych z serwera...</div>}

      {posts.length > 0 && (
        <div>
          {posts.map(post => (
            <div key={post.id} style={{ border: '1px solid #ddd', padding: '16px', marginBottom: '12px', borderRadius: '4px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#1a1a2e' }}>
                {post.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
                {post.body}
              </p>
            </div>
          ))}
        </div>
      )}

      <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#1a1a2e', marginTop: '24px' }}>Jak to działa w Next.js Server Component:</h3>

      <div style={s.codeBlock}>
{`// app/blog/page.tsx — Server Component
async function BlogPage() {
  // Fetch jest wykonywany na SERWERZE, nie w przeglądarce
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
  const posts = await response.json();

  return (
    <div>
      <h1>Blog</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
    </div>
  );
}

export default BlogPage;`}
      </div>

      <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#e8f5e9', borderLeft: '4px solid #4caf50', borderRadius: '4px' }}>
        <strong style={{ color: '#2e7d32' }}>✓ Korzyści:</strong>
        <ul style={s.list}>
          <li style={s.listItem}>Fetch jest szybki (serwer do serwera)</li>
          <li style={s.listItem}>HTML jest gotowy dla wyszukiwarek</li>
          <li style={s.listItem}>Brak "loading state" — treść jest natychmiast</li>
          <li style={s.listItem}>Mniejszy JavaScript bundle</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div style={s.container}>
      <h1 style={s.h1}>Komponenty serwerowe (React Server Components)</h1>

      <div style={s.tabs}>
        <button style={s.tab(tab === "czym-jest")} onClick={() => setTab("czym-jest")}>
          Czym jest RSC?
        </button>
        <button style={s.tab(tab === "ograniczenia")} onClick={() => setTab("ograniczenia")}>
          Ograniczenia
        </button>
        <button style={s.tab(tab === "korzysci")} onClick={() => setTab("korzysci")}>
          Korzyści
        </button>
        <button style={s.tab(tab === "demo-fetch")} onClick={() => setTab("demo-fetch")}>
          Demo Fetch
        </button>
      </div>

      {tab === "czym-jest" && renderCzymJest()}
      {tab === "ograniczenia" && renderOgraniczenia()}
      {tab === "korzysci" && renderKorzysci()}
      {tab === "demo-fetch" && renderDemo()}
    </div>
  );
}
