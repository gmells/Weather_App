import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { fetchWeather } from "./api/fetchWeather";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const searchFor = (city) => {
  const input = screen.getByLabelText("City");
  fireEvent.change(input, { target: { value: city } });
  fireEvent.keyDown(input, { key: "Enter" });
};

describe("fetchWeather", () => {
  it("explains a missing API key", async () => {
    await expect(fetchWeather("London", "")).rejects.toThrow(/API key/);
  });

  it("reports an unknown city", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(fetchWeather("Nowhere", "k")).rejects.toThrow(/No city found/);
  });
});

describe("App", () => {
  it("shows the weather for a city", async () => {
    vi.stubEnv("VITE_OPENWEATHER_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          name: "London",
          sys: { country: "GB" },
          main: { temp: 11.6 },
          weather: [{ icon: "04d", description: "broken clouds" }],
        }),
      })
    );
    render(<App />);
    searchFor("London");
    expect(await screen.findByText("London")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("broken clouds")).toBeInTheDocument();
  });

  it("shows an error instead of crashing", async () => {
    vi.stubEnv("VITE_OPENWEATHER_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    render(<App />);
    searchFor("Atlantis");
    expect(await screen.findByRole("alert")).toHaveTextContent(/No city found/);
  });
});
