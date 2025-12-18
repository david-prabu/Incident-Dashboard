import React, { useEffect } from "react";
import { useIncidentsStore } from "../state/incidentsStore";
import { IncidentList } from "../components/IncidentList";
import { Filters } from "../components/Filters";
import { IncidentDetails } from "../components/incidentDetails";

export const Dashboard: any = () => {
  const {
    loadIncidents,
    loading,
    error,
    incidents,
    incidentDetails,
    clearIncidentDetails,
  } = useIncidentsStore();

  const handleEsc = (e: any) => {
    if (e.key === "Escape") clearIncidentDetails();
  };

  // BUG:FIXED no dependency array, will re-run on every render
  useEffect(() => {
    loadIncidents();

    window.addEventListener("keydown", handleEsc);

    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2>Filters</h2>
        <Filters />
      </aside>

      {/* BUG:FIXED may receive undefined when data not yet loaded */}
      <section className="content" aria-label="Incident list">
        {loading && <div>Loading incidents…</div>}
        {error && <div role="alert">Error: {error}</div>}
        {!loading && !error && incidents && <IncidentList />}
      </section>

      {incidentDetails && (
        <aside className="details-panel">
          <button className="close-btn" onClick={clearIncidentDetails}>
            X
          </button>
          <h2>Incident Details</h2>{" "}
          <IncidentDetails incidentDetails={incidentDetails} />
        </aside>
      )}
    </div>
  );
};
