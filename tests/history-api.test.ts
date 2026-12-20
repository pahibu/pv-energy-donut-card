// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/pv-energy-donut-card";
import type { HomeAssistant } from "../src/types";

type HistoryCard = HTMLElement & {
  hass: HomeAssistant;
  fetchPeriodValues(entities: string[], start: Date, end: Date): Promise<Map<string, number>>;
};

const start = new Date("2026-12-01T00:00:00Z");
const end = new Date("2026-12-02T00:00:00Z");
const entity = "sensor.energy";
const history = [[
  { entity_id: entity, state: "10" },
  { state: "12" },
  { state: "0" },
  { state: "3" }
]];

afterEach(() => vi.unstubAllGlobals());

describe("Home Assistant history API", () => {
  it("uses authenticated history when the statistics request fails", async () => {
    const fetchWithAuth = vi.fn().mockResolvedValue(new Response(JSON.stringify(history)));
    const unauthenticatedFetch = vi.fn();
    vi.stubGlobal("fetch", unauthenticatedFetch);
    const card = document.createElement("pv-energy-donut-card") as unknown as HistoryCard;
    card.hass = {
      states: {},
      callWS: vi.fn().mockRejectedValue(new Error("Statistics unavailable")),
      fetchWithAuth
    };

    const values = await card.fetchPeriodValues([entity], start, end);

    expect(values.get(entity)).toBe(5);
    expect(unauthenticatedFetch).not.toHaveBeenCalled();
    const url = new URL(fetchWithAuth.mock.calls[0][0], "https://home-assistant.test");
    expect(decodeURIComponent(url.pathname)).toBe(`/api/history/period/${start.toISOString()}`);
    expect(url.searchParams.get("filter_entity_id")).toBe(entity);
    expect(url.searchParams.get("end_time")).toBe(end.toISOString());
    expect(url.searchParams.has("minimal_response")).toBe(true);
    expect(url.searchParams.has("no_attributes")).toBe(true);
  });

  it("keeps statistics as the preferred data source", async () => {
    const fetchWithAuth = vi.fn();
    const card = document.createElement("pv-energy-donut-card") as unknown as HistoryCard;
    card.hass = {
      states: {},
      callWS: vi.fn().mockResolvedValue({ [entity]: [{ change: 2 }, { change: 3 }] }),
      fetchWithAuth
    };

    expect((await card.fetchPeriodValues([entity], start, end)).get(entity)).toBe(5);
    expect(fetchWithAuth).not.toHaveBeenCalled();
  });

  it("propagates authenticated HTTP failures instead of retrying without auth", async () => {
    const unauthenticatedFetch = vi.fn();
    vi.stubGlobal("fetch", unauthenticatedFetch);
    const card = document.createElement("pv-energy-donut-card") as unknown as HistoryCard;
    card.hass = {
      states: {},
      fetchWithAuth: vi.fn().mockResolvedValue(new Response(null, { status: 403 }))
    };

    await expect(card.fetchPeriodValues([entity], start, end)).rejects.toThrow("403");
    expect(unauthenticatedFetch).not.toHaveBeenCalled();
  });
});
