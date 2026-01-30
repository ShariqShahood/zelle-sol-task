import '../styles/Cards.css';

const StatCard = ({ title, value, change, trend }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <p className="stat-title">{title}</p>
        <div className={`trend-badge ${trend}`}>
          {trend === 'up' ? '↗' : '↘'} {change}
        </div>
      </div>
      <h2 className="stat-value">{value}</h2>
      <div className="stat-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: trend === 'up' ? '75%' : '30%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
