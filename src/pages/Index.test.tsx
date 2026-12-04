import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Index, { neutronPower, neutronK371Drive, md3Power } from "./Index";

describe("Index page", () => {
  it("preserves the MD3 published 3.5 mm rating of 80 mW per channel at 32 ohms", () => {
    expect(md3Power.singleEnded.published32MW).toBe(80);
    expect(Math.sqrt(md3Power.singleEnded.published32MW / 1000 * 32)).toBeCloseTo(1.6, 5);
  });
  it("preserves the MD3 published 4.4 mm rating of 180 mW per channel at 32 ohms", () => {
    expect(md3Power.balanced.published32MW).toBe(180);
    expect(Math.sqrt(md3Power.balanced.published32MW / 1000 * 32)).toBeCloseTo(2.4, 5);
  });
  it("keeps independent 300 ohm measurements separate from published ratings", () => {
    expect(md3Power.singleEnded.measured300MW).toBe(13.12);
    expect(md3Power.balanced.measured300MW).toBe(52.38);
  });
  it("uses 68 mW into 32 ohms for the Neutron K371 power and headroom", () => {
    expect(neutronPower.power32MW).toBe(68);
    expect(neutronK371Drive.voltage).toBeCloseTo(1.47513, 5);
    expect(neutronK371Drive.currentMA).toBeCloseTo(46.09772, 5);
    expect(neutronK371Drive.ceilingDB).toBeCloseTo(117.32509, 5);
    expect(neutronK371Drive.headroomDB).toBeCloseTo(8.32509, 5);
  });
  it("preserves the measured 14 mW at 300 ohms separately from the nominal 2 Vrms", () => {
    expect(neutronPower.power300MW).toBe(14);
    expect(neutronPower.nominalVoltage).toBe(2);
    expect(neutronPower.nominalVoltage ** 2 / 120 * 1000).toBeCloseTo(33.33333, 5);
  });
  it("renders the HeartByte hero and section headings", () => {
    render(
      <MemoryRouter>
        <Index />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Pocket Hi-Fi Guide/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("heading", { level: 2, name: /software/i }),
    ).toBeInTheDocument();
  });
});