import "@testing-library/jest-dom";
import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";

import { describe, it, expect, vi, beforeEach } from "vitest";
import * as api from "../src/api/incidents";
import { IncidentDto } from "../src/types/types";
import { Dashboard } from "../src/pages/Dashboard";

const mockIncidents: IncidentDto[] | null = [
  {
    id: "244",
    title: "Incident #244",
    severity: "medium",
    timestamp: "2025-12-18T17:12:56.876Z",
  },
  {
    id: "42",
    title: "Incident #42",
    severity: "low",
    timestamp: "2025-12-18T15:37:51.446Z",
    description: "Additional context for incident 42",
  },
  {
    id: "130",
    title: "Incident #130",
    severity: "critical",
    timestamp: "2025-12-18T14:39:10.713Z",
  },
  {
    id: "220",
    title: "Incident #220",
    severity: "critical",
    timestamp: "2025-12-18T14:32:56.264Z",
    description: "Additional context for incident 220",
  },
];

describe("Test suits for fetching, filtering, events", async () => {
  vi.mock("../src/api/incidents", () => ({
    fetchIncidents: vi.fn(),
  }));

  beforeEach(() => {
    vi.resetAllMocks();
  });
  vi.mocked(api.fetchIncidents).mockResolvedValue(mockIncidents);

  render(React.createElement(Dashboard));

  it("shows loading state while incidents are being fetched", async () => {
    vi.spyOn(api, "fetchIncidents").mockResolvedValueOnce(mockIncidents);

    expect(screen.getByText(/loading incidents/i)).toBeInTheDocument();

    await screen.findByText("Incident #244");

    expect(screen.queryByText(/loading incidents/i)).toBeNull();
  });

  it("filters incidents by severity", async () => {
    await screen.findByText("Incident #244");

    fireEvent.change(screen.getByLabelText(/severity/i), {
      target: { value: "crictical" },
    });

    expect(screen.getByText("Incident #130")).toBeInTheDocument();
    expect(screen.getByText("Incident #220")).toBeInTheDocument();

    expect(screen.queryByText("Incident #220")).toBeNull();
    expect(screen.queryByText("Incident #220")).toBeNull();
  });

  it("filters incidents by seacrh after debounce", async () => {
    await screen.findByText("Incident #244");

    fireEvent.change(screen.getByPlaceholderText(/title contains/i), {
      target: { value: "220" },
    });

    expect(screen.getByText("Incident #244")).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(300);
    });

    expect(screen.getByText("Incident #220")).toBeNull();
    expect(screen.queryByText("Incident #244")).toBeNull();
  });

  it("filters incidents by seacrh after debounce", async () => {
    const item = await screen.findByText("Incident #42");

    await screen.findByText("Incident #244");

    fireEvent.click(item);

    expect(
      screen.getByText(/additional context for incident 42/)
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.queryByText(/additional context for incident 42/)).toBeNull();
  });
});
