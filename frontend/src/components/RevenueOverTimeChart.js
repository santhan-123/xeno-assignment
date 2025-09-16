import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { fetchRevenueOverTime } from '../api/metrics';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const RevenueOverTimeChart = () => {
  const [revenueData, setRevenueData] = useState({});

  useEffect(() => {
    fetchRevenueOverTime().then(data => setRevenueData(data.revenueByMonth));
  }, []);

  const labels = Object.keys(revenueData);
  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: labels.map(month => revenueData[month]),
        borderColor: '#36A2EB',
        backgroundColor: 'rgba(54,162,235,0.2)',
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Revenue Over Time (Monthly)' },
    },
  };

  return (
    <div className="dashboard-card">
      <Line data={data} options={options} />
    </div>
  );
};

export default RevenueOverTimeChart;
