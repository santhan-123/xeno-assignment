import React, { useEffect, useState } from 'react';
import { fetchTopCustomers } from '../api/metrics';

const TopCustomersCard = () => {
  const [topCustomers, setTopCustomers] = useState([]);

  useEffect(() => {
    fetchTopCustomers().then(data => setTopCustomers(data.topCustomers));
  }, []);

  return (
    <div className="dashboard-card">
      <h3>Top 5 Customers by Spend</h3>
      <ul>
        {topCustomers.map((cust, idx) => (
          <li key={cust.shopify_id}>
            {idx + 1}. ₹{cust.total_spent.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopCustomersCard;
