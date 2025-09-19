import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function FeatureDetails() {
  const { id } = useParams();
  const [feature, setFeature] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchFeature() {
      try {
        const res = await fetch(`/api/features/${id}`);
        if (!res.ok) throw new Error('Failed to fetch feature details');
        const data = await res.json();
        setFeature(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchFeature();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!feature) return <div>Feature not found.</div>;

  // Prepare chart data
  const supportHistory = feature.supportHistory || [];
  const chartData = {
    labels: supportHistory.map(s => `${s.browsers_name || s.name} ${s.browsers_version || s.version}`),
    datasets: [
      {
        label: 'Support Date',
        data: supportHistory.map(s => new Date(s.status_date).getTime()),
        backgroundColor: 'rgba(37, 99, 235, 0.6)',
      },
    ],
  };
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Feature Support Timeline',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const date = new Date(context.parsed.y);
            return `Supported on: ${date.toLocaleDateString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        type: 'linear',
        ticks: {
          callback: function(value) {
            return new Date(value).toLocaleDateString();
          }
        },
        title: {
          display: true,
          text: 'Date'
        }
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">{feature.name}</h2>
      <p className="mb-4">{feature.description}</p>
      {feature.code_snippets && (
        <div className="mb-4">
          <h3 className="text-lg font-bold mb-2">Code Examples</h3>
          {Object.entries(feature.code_snippets).map(([lang, code]) => (
            <div key={lang} className="mb-2">
              <h4 className="font-semibold">{lang}</h4>
              <SyntaxHighlighter language={lang} style={materialLight}>
                {code}
              </SyntaxHighlighter>
            </div>
          ))}
        </div>
      )}
      <h3 className="text-lg font-bold mb-2">Support History</h3>
      <ul className="mb-4">
        {supportHistory.length > 0 ? (
          supportHistory
            .sort((a, b) => new Date(a.status_date) - new Date(b.status_date))
            .map((support, idx) => (
              <li key={idx} className="mb-2">
                <span className="font-semibold">{support.browsers_name || support.name} {support.browsers_version || support.version}:</span> {support.status} on {support.status_date}
              </li>
            ))
        ) : (
          <li>No support history available.</li>
        )}
      </ul>
      {supportHistory.length > 0 && (
        <div className="mb-8">
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}
