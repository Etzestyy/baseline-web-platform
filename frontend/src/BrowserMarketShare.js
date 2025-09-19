import React, { useEffect, useState } from 'react';
import Chart from 'chart.js/auto';
import axios from 'axios';

export default function BrowserMarketShare() {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get('/api/browser-market-share').then(res => setData(res.data));
  }, []);
  useEffect(() => {
    if (data.length === 0) return;
    const ctx = document.getElementById('marketShareChart').getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: data.map(d => d.browser),
        datasets: [{
          data: data.map(d => d.market_share),
          backgroundColor: [
            '#4285F4', '#FF9500', '#34A853', '#EA4335', '#A0A0A0'
          ]
        }]
      }
    });
  }, [data]);
  return <canvas id="marketShareChart" width={400} height={400}></canvas>;
}
