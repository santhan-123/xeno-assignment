import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { fetchNewCustomersPerMonth } from '../api/metrics';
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

const NewCustomersPerMonthChart = () => {
  const [customerData, setCustomerData] = useState({});

  useEffect(() => {
    fetchNewCustomersPerMonth().then(data => setCustomerData(data.newCustomersByMonth));
  }, []);

  const labels = Object.keys(customerData);
  const data = {
    labels,
    datasets: [
      {
        label: 'New Customers',
        data: labels.map(month => customerData[month]),
        backgroundColor: '#FF6384',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'New Customers Per Month' },
    },
  };

  return (
    <div className="dashboard-card">
      <Bar data={data} options={options} />
    </div>
  );
};

export default NewCustomersPerMonthChart;
