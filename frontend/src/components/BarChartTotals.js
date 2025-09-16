import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchTotals } from '../api/metrics';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChartTotals = () => {
  const [totals, setTotals] = useState({ customers: 0, products: 0, orders: 0 });

  useEffect(() => {
    fetchTotals().then(setTotals);
  }, []);

  const data = {
    labels: ['Customers', 'Products', 'Orders'],
    datasets: [
      {
        label: 'Total Count',
        data: [totals.customers, totals.products, totals.orders],
        backgroundColor: ['#36A2EB', '#FFCE56', '#FF6384'],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Totals Overview' },
    },
  };

  return (
    <div className="dashboard-card">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChartTotals;
