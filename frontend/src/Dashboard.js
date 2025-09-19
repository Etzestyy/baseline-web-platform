import React, { useEffect, useState } from 'react';
import socket from './socket';

export default function Dashboard() {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [browserFilter, setBrowserFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    async function fetchFeatures() {
      setLoading(true);
      let url = '/api/features?';
      if (searchQuery) url += `name=${encodeURIComponent(searchQuery)}&`;
      if (browserFilter) url += `browser=${encodeURIComponent(browserFilter)}&`;
      if (statusFilter) url += `status=${encodeURIComponent(statusFilter)}&`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch features');
        const data = await res.json();
        setFeatures(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatures();
  }, [searchQuery, browserFilter, statusFilter]);

  useEffect(() => {
    socket.on('feature-status-update', (data) => {
      setFeatures(prevFeatures => prevFeatures.map(f =>
        f.id === data.featureId ? { ...f, status: data.newStatus } : f
      ));
    });
    return () => socket.off('feature-status-update');
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Web Features Dashboard</h2>
      <div className="mb-4 flex gap-4 flex-wrap">
        <input
          type="text"
          placeholder="Search by feature name"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="text"
          placeholder="Filter by browser"
          value={browserFilter}
          onChange={e => setBrowserFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="text"
          placeholder="Filter by status"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Description</th>
            <th className="border px-2 py-1">Group</th>
            <th className="border px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.id}>
              <td className="border px-2 py-1">{feature.name}</td>
              <td className="border px-2 py-1">{feature.description}</td>
              <td className="border px-2 py-1">{feature.group || '-'}</td>
              <td className="border px-2 py-1">{feature.status || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
