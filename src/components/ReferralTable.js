import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/ReferralTable.css";

function ReferralTable({ referrals }) {
  const navigate = useNavigate();

  const [selectedRow, setSelectedRow] =
    useState(null);

  const handleRowClick = (id) => {
    setSelectedRow(id);

    setTimeout(() => {
      navigate(`/referral/${id}`);
    }, 120);
  };

  return (
    <div className="table-section">

      <table className="referral-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Date</th>
            <th>Profit</th>
          </tr>
        </thead>

        <tbody>

          {referrals.map((item) => (

            <tr
              key={item.id}
              className={`clickable-row ${
                selectedRow === item.id
                  ? "selected-row"
                  : ""
              }`}
              onClick={() =>
                handleRowClick(item.id)
              }
            >

              <td>{item.name}</td>

              <td>{item.service}</td>

              <td>{item.date}</td>

              <td className="profit">
                ${item.profit.toLocaleString()}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ReferralTable;