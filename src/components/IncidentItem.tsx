import React from "react";
import { ItemsProps, Severity } from "../types/types";

function severityClass(severity: Severity): string {
  switch (severity) {
    case "critical":
      return "badge badge-critical";
    case "high":
      return "badge badge-high";
    case "medium":
      return "badge badge-medium";
    case "low":
    default:
      return "badge badge-low";
  }
}

export const IncidentItem: React.FC<ItemsProps> = React.memo(
  ({ incident, onClick }) => {
    return (
      <li className="incident-item" onClick={onClick} tabIndex={0}>
        <div>
          <strong>{incident.title}</strong>
        </div>
        <div>
          <span className={severityClass(incident.severity)}>
            {incident.severity.toUpperCase()}
          </span>{" "}
          <span>{new Date(incident.timestamp).toLocaleString()}</span>
        </div>
      </li>
    );
  }
);
