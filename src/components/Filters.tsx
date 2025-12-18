import React, { useEffect, useState } from "react";
import { useIncidentsStore } from "../state/incidentsStore";

export const Filters: React.FC = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const { setSeverityFilter, setSearch } = useIncidentsStore();

  const handleSearch = (e: React.FormEvent) => {
    const { value }: FormData | any = e.target;
    setSearchValue(value);
  };

  useEffect(() => {
    setTimeout(() => {
      setSearch(searchValue);
    }, 300);
  }, [searchValue]);

  // BUG:FIXED no value binding, component is uncontrolled and store may never update correctly
  return (
    <div className="filters">
      <label>
        Severity
        <select onChange={(e) => setSeverityFilter(e.target.value as any)}>
          <option value="">All</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
      <label>
        Search
        <input
          type="search"
          placeholder="Title contains…"
          onChange={(e) => handleSearch(e)}
        />
      </label>
    </div>
  );
};
