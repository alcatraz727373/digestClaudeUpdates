import type { SourceResult, PipelineState, ContentItem } from "../types.js";

interface StatusIncident {
  id: string;
  name: string;
  status: string;
  impact: string;
  created_at: string;
  updated_at: string;
  shortlink: string;
  incident_updates: {
    body: string;
    status: string;
    updated_at: string;
  }[];
}

interface StatusSummary {
  status: { indicator: string; description: string };
  incidents: StatusIncident[];
}

export async function fetchStatusPage(
  state: PipelineState
): Promise<{ result: SourceResult; newIncidentIds: string[] }> {
  const res = await fetch("https://status.anthropic.com/api/v2/summary.json");

  if (!res.ok) {
    return {
      result: {
        source: "status-page",
        items: [],
        error: `Status page returned ${res.status}`,
      },
      newIncidentIds: state.lastStatusIncidentIds,
    };
  }

  const data: StatusSummary = await res.json();
  const knownIds = new Set(state.lastStatusIncidentIds);
  const newIncidents = data.incidents.filter((i) => !knownIds.has(i.id));

  const items: ContentItem[] = newIncidents.map((i) => {
    const latestUpdate = i.incident_updates?.[0];
    const body = latestUpdate
      ? `${i.name}\n\nStatus: ${i.status} | Impact: ${i.impact}\n\nLatest update: ${latestUpdate.body}`
      : `${i.name}\n\nStatus: ${i.status} | Impact: ${i.impact}`;

    const severity =
      i.impact === "critical"
        ? "critical"
        : i.impact === "major"
          ? "warning"
          : "info";

    return {
      source: "status-page",
      title: `[${i.impact.toUpperCase()}] ${i.name}`,
      body,
      url: i.shortlink,
      date: i.created_at,
      severity,
    };
  });

  const allIds = data.incidents.map((i) => i.id);

  return {
    result: { source: "status-page", items },
    newIncidentIds: allIds,
  };
}
