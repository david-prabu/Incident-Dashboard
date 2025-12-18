export type Severity = "critical" | "high" | "medium" | "low";

export const SEVERITIES: Severity[] = ["critical", "high", "medium", "low"];

export const DetailsKeys = ["Id", "Title", "Severity", "Description"];

type SeverityFilter = "" | "critical" | "high" | "medium" | "low";

export type IncidentDto = {
  id: string;
  title: string;
  severity: Severity;
  timestamp: string; // ISO string
  description?: string;
};

export type IncidentState = {
  incidents: IncidentDto[] | null;
  loading: boolean;
  error: string | null;
  severityFilter: SeverityFilter;
  search: string;
  selectedId: string | null;
  loadIncidents: () => Promise<void>;
  setSeverityFilter: (value: SeverityFilter) => void;
  setSearch: (value: string) => void;
  selectIncident: (id: string | null) => void;
  filteredIncidents: IncidentDto[];
  filterIncidents: () => void;
  incidentDetails: IncidentDto | null;
  clearIncidentDetails: () => void;
};

export type IncidentListItem = {
  id: string;
  title: string;
  severity: Severity;
  timestamp: string;
};

export type ItemsProps = {
  incident: IncidentListItem;
  onClick?: () => void;
};

export type DetailsProps = {
  incidentDetails: IncidentDto | null;
};
