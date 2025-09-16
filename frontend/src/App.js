
import './styles/Dashboard.css';
import BarChartTotals from './components/BarChartTotals';
import AOVCard from './components/AOVCard';
import RepeatCustomersCard from './components/RepeatCustomersCard';
import RevenueOverTimeChart from './components/RevenueOverTimeChart';
import NewCustomersPerMonthChart from './components/NewCustomersPerMonthChart';
import TopCustomersCard from './components/TopCustomersCard';

function App() {
  return (
    <div className="dashboard-container">
      <h1>Business Dashboard</h1>
      <div className="dashboard-row">
        <BarChartTotals />
        <AOVCard />
        <RepeatCustomersCard />
        <TopCustomersCard />
      </div>
      <div className="dashboard-row">
        <RevenueOverTimeChart />
        <NewCustomersPerMonthChart />
      </div>
    </div>
  );
}

export default App;
