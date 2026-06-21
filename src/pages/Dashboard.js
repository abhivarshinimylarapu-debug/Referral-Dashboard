import { useState } from "react";

import Navbar from "../components/Navbar";
import OverviewCards from "../components/OverviewCards";
import ServiceSummary from "../components/ServiceSummary";
import ShareReferral from "../components/ShareReferral";
import SearchFilter from "../components/SearchFilter";
import ReferralTable from "../components/ReferralTable";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

import referralsData from "../data/referrals";

import "../styles/Dashboard.css";

function Dashboard() {
  const ITEMS_PER_PAGE = 10;

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] =
    useState("Newest");

  const [currentPage, setCurrentPage] =
    useState(1);

  // Search
  const filteredReferrals =
    referralsData.filter((item) => {
      const value = search.toLowerCase();

      return (
        item.name.toLowerCase().includes(value) ||
        item.service
          .toLowerCase()
          .includes(value) ||
        item.email
          .toLowerCase()
          .includes(value)
      );
    });

  // Sort
  const sortedReferrals = [...filteredReferrals].sort(
    (a, b) => {
      if (sortBy === "Newest") {
        return (
          new Date(b.date) -
          new Date(a.date)
        );
      }

      return (
        new Date(a.date) -
        new Date(b.date)
      );
    }
  );

  // Pagination
  const totalPages = Math.ceil(
    sortedReferrals.length / ITEMS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * ITEMS_PER_PAGE;

  const currentReferrals =
    sortedReferrals.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

  return (
    <div className="dashboard-page">

      <Navbar />

      <div className="dashboard-container">

        <div className="dashboard-heading">

          <h1>Referral Dashboard</h1>

          <p>
            Track your referrals,
            earnings and partner
            activity in one place.
          </p>

        </div>

        {/* Dynamic Overview */}
        <OverviewCards
          referrals={referralsData}
        />

        <ServiceSummary />

        <ShareReferral />

        <SearchFilter
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          setCurrentPage={setCurrentPage}
        />

        <ReferralTable
          referrals={currentReferrals}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />

      </div>

      <Footer />

    </div>
  );
}

export default Dashboard;