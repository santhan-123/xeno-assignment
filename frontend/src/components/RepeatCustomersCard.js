
import React, { useEffect, useState } from 'react';
import { fetchRepeatCustomers } from '../api/metrics';

const RepeatCustomersCard = () => {
  const [repeatCustomerCount, setRepeatCustomerCount] = useState(0);

  useEffect(() => {
    fetchRepeatCustomers().then(data => setRepeatCustomerCount(data.repeatCustomerCount));
  }, []);

  return (
    <div className="dashboard-card">
      <h3>Repeat Customers</h3>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        {repeatCustomerCount}
      </p>
    </div>
  );
};

export default RepeatCustomersCard;
