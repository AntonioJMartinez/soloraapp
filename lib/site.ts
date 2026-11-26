export const siteConfig = {
  name: "Solora",
  shortName: "Solora",
  url: "https://www.solora.app",
  title: "Solora | Sunrise, Sunset, Moon Phase and Aurora Forecast App",
  description:
    "Plan sunrise and sunset shoots, golden hour sessions, moon phase calendars, aurora forecasts, Milky Way visibility, tides, and major astronomical events with Solora.",
  ogImage: "/cover.jpg",
  pressImage: "/soloraBento.jpg",
  icon: "/solora-app-icon.png",
  appStoreId: "6502008343",
  appStoreUrl: "https://apps.apple.com/app/id6502008343",
  appStoreDeveloperUrl: "https://apps.apple.com/us/developer/antonio-jose-martinez-sanchez/id910881251",
  author: "Antonio Jose Martinez Sanchez",
  twitterHandle: "@solora_app",
} as const

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString()
}
