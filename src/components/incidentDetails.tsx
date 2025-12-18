import React from "react";
import { DetailsKeys, DetailsProps } from "../types/types";

export const IncidentDetails: React.FC<DetailsProps> = React.memo(
  ({ incidentDetails }: any) => {
    return (
      <>
        {DetailsKeys.map((item: any) => (
          <p>
            <b>{item}:</b> {incidentDetails[item.toLowerCase()] ?? "N/A"}
          </p>
        ))}
      </>
    );
  }
);
