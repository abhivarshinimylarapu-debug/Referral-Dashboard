import "../styles/ServiceSummary.css";

function ServiceSummary() {
  return (
    <div className="service-section">

      <h3 className="section-title">
        Service summary
      </h3>

      <div className="service-grid">

        <div className="service-card">
          <span>SERVICE</span>
          <h4>some service</h4>
        </div>

        <div className="service-card">
          <span>YOUR REFERRALS</span>
          <h4>0 + 0</h4>
        </div>

        <div className="service-card">
          <span>ACTIVE REFERRALS</span>
          <h4>0 + 0</h4>
        </div>

        <div className="service-card">
          <span>TOTAL REF. EARNINGS</span>
          <h4>$0.00</h4>
        </div>

      </div>

    </div>
  );
}

export default ServiceSummary;