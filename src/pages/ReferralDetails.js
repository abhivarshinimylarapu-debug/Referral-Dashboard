import { Link, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import referrals from "../data/referrals";

import "../styles/ReferralDetails.css";

function ReferralDetails() {
  const { id } = useParams();

  const referral = referrals.find(
    (item) => item.id === Number(id)
  );

  if (!referral) {
    return <h2>Referral Not Found</h2>;
  }

  return (
    <div className="details-page">

      <Navbar />

      <div className="details-container">

        <Link
          to="/dashboard"
          className="back-link"
        >
          ← Back to dashboard
        </Link>

        <h1 className="details-title">
          Referral Details
        </h1>

        <p className="details-subtitle">
          Full information for this referral partner.
        </p>

        <div className="details-card">

          <div className="details-header">

            <h2>{referral.name}</h2>

            <span className="service-badge">
              {referral.service}
            </span>

          </div>

          <div className="detail-row">
            <span className="detail-label">REFERRAL ID</span>
            <span className="detail-value">{referral.id}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">NAME</span>
            <span className="detail-value">{referral.name}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">EMAIL</span>
            <span className="detail-value">{referral.email}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">SERVICE NAME</span>
            <span className="detail-value">{referral.service}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">DATE</span>
            <span className="detail-value">{referral.date}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">PROFIT</span>
            <span className="detail-value">{referral.profit}</span>
          </div>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default ReferralDetails;