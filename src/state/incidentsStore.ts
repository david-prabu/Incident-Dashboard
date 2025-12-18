import { create } from "zustand";
import { Normalize } from "../api/noramlize";
import { IncidentDto, IncidentState } from "../types/types";
import { fetchIncidents } from "../api/incidents";

export const useIncidentsStore = create<IncidentState>((set, get) => ({
  incidents: null,
  filteredIncidents: [],
  loading: false,
  error: null,
  severityFilter: "",
  search: "",
  selectedId: null,
  incidentDetails: null,
  async loadIncidents() {
    // BUG:FIXED never sets loading back to false on error
    set({ loading: true, error: null });
    try {
      const data: any = await fetchIncidents();
      // BUG:FIXED raw data, no normalisation, order unstable
      const nomalizedData = Normalize(data);

      console.log(nomalizedData);

      set({
        incidents: nomalizedData,
        loading: false,
        filteredIncidents: nomalizedData,
      });
    } catch (e: any) {
      set({ error: e?.message ?? "Unknown error", loading: false });
    }
  },
  setSeverityFilter(value) {
    set({ severityFilter: value });
    get().filterIncidents();
  },
  setSearch(value) {
    // BUG:FIXED does not trim, no normalisation
    set({ search: value.trim() });
    get().filterIncidents();
  },
  selectIncident(id) {
    const { incidents } = get();

    let details = incidents?.find((item) => item.id == id);

    set({ incidentDetails: details });
    set({ selectedId: id });
  },
  filterIncidents() {
    const { incidents, severityFilter, search } = get();

    if (!incidents) return [] as IncidentDto[];

    set({
      filteredIncidents: incidents.filter((incident) => {
        if (severityFilter && incident.severity !== severityFilter)
          return false;

        if (
          search &&
          !incident.title.toLowerCase().includes(search.toLowerCase())
        )
          return false;

        return true;
      }),
    });
  },

  clearIncidentDetails() {
    set({ incidentDetails: null });
  },
}));
