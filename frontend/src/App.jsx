import { useState, useEffect } from 'react';

// Access the globally defined constant from vite.config.js.
// Vite injects this variable globally based on the 'define' option.
const APP_TITLE = __APP_TITLE__; 

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use useEffect to handle side effects like setting the document title
  // and fetching API data when the component mounts.
  useEffect(() => {
    // 1. Set the browser tab title dynamically
    document.title = APP_TITLE;
    
    // 2. Fetch API data from the common '/api/status' endpoint
    fetch('/api/status')
      .then(res => {
        if (!res.ok) {
          // Throw an error if the server response is not OK (e.g., 404, 500)
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(setData)
      .catch(error => {
        console.error('Error fetching data:', error);
        // Set fallback data in case of an API error
        setData({ status: 'API Error: Server Unreachable', serverPort: 'N/A' });
      })
      .finally(() => setLoading(false));
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        
        <h1 style={{ fontSize: '1.8rem', color: '#333' }}>{APP_TITLE} Client</h1>
        <p style={{ color: '#555', marginBottom: '20px' }}>Client running on Port 3000 (Vite Dev Server)</p>
        
        <hr style={{ margin: '20px 0', borderColor: '#eee' }} />
        
        <h2 style={{ fontSize: '1.2rem', color: '#666' }}>API Status (Proxied via NGINX)</h2>
        
        {loading ? (
          <p style={{ color: '#007bff' }}>Server Status: Loading...</p>
        ) : (
          <div style={{ lineHeight: '1.8' }}>
            <p><strong>Status:</strong> <span style={{ color: data.status === 'OK' ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>{data.status}</span></p>
            <p><strong>Server Port:</strong> {data.serverPort}</p>
            <p><strong>Server Time:</strong> {data.currentTime}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;