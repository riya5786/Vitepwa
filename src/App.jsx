// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import appLogo from '/favicon.svg'
// import PWABadge from './PWABadge.jsx'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={appLogo} className="logo" alt="vite-project logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>vite-project</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//       <PWABadge />
//     </>
//   )
// }

// export default App
// import { useEffect, useState } from "react";

// function App() {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const apiKey = import.meta.env.VITE_CRICAPI_KEY || "";
//   const url = "https://api.cricapi.com/v1/currentMatches";

//   useEffect(() => {
//     if (!apiKey) {
//       setError("Add VITE_CRICAPI_KEY in .env and restart dev server.");
//       setLoading(false);
//       setNews([
//         { title: "No API key", description: "Please configure your API key in .env" },
//       ]);
//       return;
//     }

//     const fetchNews = async () => {
//       try {
//         const res = await fetch(`${url}?apikey=${encodeURIComponent(apiKey)}`);
//         if (!res.ok) {
//           throw new Error(`HTTP ${res.status}`);
//         }
//         const data = await res.json();
//         const items = Array.isArray(data.articles) ? data.articles : Array.isArray(data.data) ? data.data : [];
//         setNews(items);
//       } catch (err) {
//         setError("Could not load news from API. Check your key and endpoint.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNews();
//   }, [apiKey]);

//   return (
//     <div style={{ padding: "1rem", fontFamily: "Arial, sans-serif", maxWidth: 980, margin: "0 auto" }}>
//       <header style={{ marginBottom: "1rem" }}>
//         <h1 style={{ margin: 0, fontSize: "clamp(1.5rem, 5vw, 2.2rem)" }}>Latest News</h1>
//         <p style={{ marginTop: 4, color: "#555" }}>Live headlines from your configured API (mobile-ready).</p>
//       </header>

//       {loading && <p>Loading news...</p>}
//       {error && <p style={{ color: "#f55" }}>{error}</p>}
//       {!loading && news.length === 0 && !error && <p>No news items found yet.</p>}

//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "0.75rem" }}>
//         {news.map((item, index) => (
//           <article
//             key={index}
//             style={{ border: "1px solid #ddd", borderRadius: 10, padding: "0.75rem", background: "#fff", boxShadow: "0 0 10px rgba(0,0,0,0.02)" }}
//           >
//             <h3 style={{ margin: "0 0 0.5rem" }}>{item.title || item.match || "Untitled"}</h3>
//             <p style={{ margin: 0, color: "#333" }}>{item.description || item.status || item.matchType || "No description available."}</p>
//           </article>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {

//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then(res => res.json())
//       .then(data => setPosts(data.slice(0,10)));
//   }, []);

//   return (
//     <div className="container">
//       <h1>📰 Latest News</h1>

//       <div className="grid">
//         {posts.map(post => (
//           <div className="card" key={post.id}>
//             <h3>{post.title}</h3>
//             <p>{post.body}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data.slice(0,12)));
  }, []);

  return (
    <div className="app">

      <header className="header">
        <h1>🌍 My News App</h1>
        <p>Latest Updates</p>
      </header>

      <div className="news-grid">
        {posts.map(post => (
          <div className="news-card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;