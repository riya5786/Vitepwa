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

//   useEffect(() => {
//     fetch("https://newsapi.org/v2/top-headlines?country=in&apiKey=db89443d63234112b9b5d86850b97c32")
//       .then(res => res.json())
//       .then(data => setNews(data.articles));
//   }, []);

//   return (
//     <div>
//       <h1>Latest News</h1>

//       {news.map((item, index) => (
//         <div key={index}>
//           <h3>{item.title}</h3>
//           <p>{item.description}</p>
//         </div>
//       ))}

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