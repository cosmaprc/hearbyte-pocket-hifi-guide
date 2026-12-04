import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Index, { neutronPower, neutronK371Drive } from "./Index";

describe("Index page", () => {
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