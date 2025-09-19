import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ApiKeys() {
  const [keys, setKeys] = useState([]);
  const [newKey, setNewKey] = useState('');

  useEffect(() => {
    axios.get('/api/api-keys').then(res => setKeys(res.data));
  }, []);

  const handleGenerate = async () => {
    const res = await axios.post('/api/api-keys');
    setNewKey(res.data.apiKey);
    setKeys([...keys, res.data.apiKey]);
  };

  const handleRevoke = async (key) => {
    await axios.delete('/api/api-keys', { data: { apiKey: key } });
    setKeys(keys.filter(k => k !== key));
  };

  return (
    <div>
      <h2>API Keys</h2>
      <button onClick={handleGenerate}>Generate New Key</button>
      {newKey && <div>New Key: {newKey}</div>}
      <ul>
        {keys.map((key, i) => (
          <li key={i}>
            {key} <button onClick={() => handleRevoke(key)}>Revoke</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
