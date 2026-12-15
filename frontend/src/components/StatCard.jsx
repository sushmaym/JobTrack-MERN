export default function StatCard({ label, value, icon: Icon, variant = 'blue' }) {
  return (
    <div className={`stat-card stat-${variant}`}>
      <div className="stat-icon">
        <Icon size={22} />
      </div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}
