export function getTheme(now: Date, sunrise: Date, sunset: Date): 'light' | 'dark' {
  const sunriseWindow = new Date(sunrise.getTime() - 30 * 60 * 1000);
  const sunsetWindow = new Date(sunset.getTime() + 30 * 60 * 1000);
  return now >= sunriseWindow && now <= sunsetWindow ? 'light' : 'dark';
}
