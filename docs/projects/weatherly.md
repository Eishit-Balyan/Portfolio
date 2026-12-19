# Weatherly

<ArticleMeta
  category="Project Documentation"
  date="2025"
  status="In Portfolio"
  :tags="['React', 'TypeScript', 'API']"
/>

Weatherly is a frontend weather application focused on presenting real-time conditions, charts, and forecasts in a clean, scannable layout.

## Stack & Dependencies

| Layer | Technology | Role |
| --- | --- | --- |
| UI Framework | React | Component composition and state updates |
| Type Safety | TypeScript | Typed API responses and forecast models |
| Data Source | Weather REST API | Current conditions and multi-day forecast |

## Data Flow

1. **Location query:** User enters a city or selects a saved location.
2. **Fetch & normalize:** API payload is validated and mapped into typed forecast intervals before rendering.
3. **Chart & forecast views:** Current metrics (temperature, wind, humidity) render above hourly/daily trend charts.

### Example Response Mapping

```ts
export interface ForecastPoint {
  timestamp: string
  temperatureC: number
  condition: string
  precipitationChance: number
}

export function normalizeForecast(raw: {
  dt_txt: string
  main: { temp: number }
  weather: Array<{ main: string }>
  pop?: number
}): ForecastPoint {
  return {
    timestamp: raw.dt_txt,
    temperatureC: Math.round(raw.main.temp),
    condition: raw.weather[0]?.main ?? 'Unknown',
    precipitationChance: Math.round((raw.pop ?? 0) * 100),
  }
}
```

## Error & Empty States

- **Network failures:** Surface a clear retry action without clearing previously loaded forecast data.
- **Missing preview assets:** In the portfolio `ProjectsWindow`, if a project screenshot is not yet present under `/public/projects/`, the card falls back to a clean title and tag summary rather than an empty frame.
