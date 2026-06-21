import {
  FaDollarSign,
  FaPercentage,
  FaLink,
  FaWallet,
  FaMoneyBillWave,
  FaCoins,
  FaBuilding,
  FaUniversity,
} from "react-icons/fa";

import "../styles/OverviewCards.css";

function OverviewCards({ referrals }) {

  const totalReferrals = referrals.length;

  const totalRevenue = referrals.reduce(
    (sum, item) => sum + item.profit,
    0
  );

  const totalBalance = totalRevenue;

  const totalEarnings = Math.round(totalRevenue * 0.06);

  const commissionAmount = Math.round(totalRevenue * 0.05);

  const discountAmount = 300;

  const discountPercentage = 60;

  const commissionDiscount = 40;

  const totalBankTransfer =
    totalRevenue - totalEarnings;

  const cards = [
    {
      icon: <FaDollarSign />,
      value: `$${totalBalance.toLocaleString()}.00`,
      label: "Total Balance",
    },
    {
      icon: <FaPercentage />,
      value: `${discountPercentage}%`,
      label: "Discount Percentage",
    },
    {
      icon: <FaLink />,
      value: totalReferrals,
      label: "Total Referral",
    },
    {
      icon: <FaWallet />,
      value: `$${discountAmount}`,
      label: "Discount Amount",
    },
    {
      icon: <FaMoneyBillWave />,
      value: `$${commissionAmount.toLocaleString()}.00`,
      label: "Commission Amount",
    },
    {
      icon: <FaCoins />,
      value: `$${totalEarnings.toLocaleString()}.00`,
      label: "Total Earnings",
    },
    {
      icon: <FaBuilding />,
      value: `${commissionDiscount}%`,
      label: "Commission Discount",
    },
    {
      icon: <FaUniversity />,
      value: `$${totalBankTransfer.toLocaleString()}.00`,
      label: "Total Bank Transfer",
    },
  ];

  return (
    <div className="overview-section">

      <h3>Overview</h3>

      <div className="overview-grid">

        {cards.map((card, index) => (

          <div
            className="overview-card"
            key={index}
          >

            <div className="overview-icon">
              {card.icon}
            </div>

            <h2>{card.value}</h2>

            <p>{card.label}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default OverviewCards;