const URL = "https://api.openweathermap.org/data/2.5/weather";

export class WeatherError extends Error {}

/**
 * Current weather for a city name, in metric units.
 * Throws WeatherError with a message that is safe to show the user.
 */
export const fetchWeather = async (
  query,
  apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
) => {
  if (!apiKey) {
    throw new WeatherError(
      "No OpenWeather API key set. Add VITE_OPENWEATHER_API_KEY to .env.local."
    );
  }

  const params = new URLSearchParams({ q: query, units: "metric", appid: apiKey });
  let res;
  try {
    res = await fetch(`${URL}?${params}`);
  } catch {
    throw new WeatherError("Could not reach the weather service. Are you online?");
  }

  if (res.status === 404) throw new WeatherError(`No city found for "${query}".`);
  if (res.status === 401) throw new WeatherError("The OpenWeather API key was rejected.");
  if (!res.ok) throw new WeatherError("The weather service had a problem. Try again.");
  return res.json();
};
