import { useState } from "react";

function App() {
  const [message, setMessage] = useState("idle");

  const handleLoadLazyClick = async () => {
    setMessage("loading...");
    try {
      await import("./LazyPanel");
      setMessage("loaded");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  };

  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>bundledDev + non-root base + dynamic import</h1>
      <p>
        Open DevTools → Network, filter <code>@vite/lazy</code>, then click the
        button.
      </p>
      <button type="button" onClick={handleLoadLazyClick}>
        Load lazy module
      </button>
      <p>
        status: <strong>{message}</strong>
      </p>
      <ul>
        <li>
          Broken: <code>GET /@vite/lazy?...</code> → 404
        </li>
        <li>
          Works if rewritten: <code>GET /web-packages/@vite/lazy?...</code>
        </li>
        <li>
          Works with <code>base: &apos;/&apos;</code>
        </li>
        <li>
          Production <code>vite build &amp;&amp; vite preview</code> under base
          works
        </li>
      </ul>
    </main>
  );
}

export default App;
