import React, { useState } from 'react';

export default function App() {
  const [cardName, setCardName] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    if (!cardName) return;
    const res = await fetch('/api/recognize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cardName }),
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Pokémon Card Price Checker</h1>
      <input
        type="text"
        placeholder="Enter card name"
        value={cardName}
        onChange={(e) => setCardName(e.target.value)}
      />
      <button onClick={handleSearch}>Check Price</button>

      {result && (
        <div style={{ marginTop: '1rem' }}>
          <h2>Result</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
