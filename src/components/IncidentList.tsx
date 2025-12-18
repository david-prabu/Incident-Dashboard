import React from "react";
import { useIncidentsStore } from "../state/incidentsStore";
import { IncidentItem } from "./IncidentItem";

export const IncidentList: React.FC = () => {
  const { filteredIncidents, selectIncident } = useIncidentsStore();

  // BUG:FIXED no guard if incidents is undefined / null
  return (
    <>
      {filteredIncidents?.length > 0 ? (
        <ul className="incident-list" role="list">
          {filteredIncidents.map((incident) => (
            <IncidentItem
              key={incident.id} // BUG:FIXED unstable key
              incident={incident}
              onClick={() => selectIncident(incident.id)}
            />
          ))}
        </ul>
      ) : (
        <p>Incidents Not Available...!</p>
      )}
    </>
  );
};
