import React, { useEffect, useState } from 'react';
import { fetchAOV } from '../api/metrics';

const AOVCard = () => {
  const [aov, setAOV] = useState(0);

  useEffect(() => {
    fetchAOV().then(data => setAOV(data.aov));
  }, []);

  return (
    <div className="dashboard-card">
      <h3>Average Order Value (AOV)</h3>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        ₹{aov.toFixed(2)}
      </p>
    </div>
  );
};

export default AOVCard;
