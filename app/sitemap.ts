import type { MetadataRoute } from "next"

import { articleModifiedDates, blogArticles } from "@/lib/blog-posts"
import { eclipseGuideSlugs } from "@/lib/eclipse-guides"
import { buildLanguageAlternates, getAvailableLocalesForPath, localizedUrl } from "@/lib/i18n"
import { infoPageSlugs } from "@/lib/info-pages"
import { featurePageSlugs } from "@/lib/marketing-content"
import { trackerPageSlugs } from "@/lib/tracker-pages"

export const dynamic = "force-static"

const staticRoutes = [
  "/",
  "/blog",
  "/press-kit",
  "/ios27",
  ...featurePageSlugs.map((slug) => `/${slug}`),
  ...trackerPageSlugs.map((slug) => `/${slug}`),
  ...infoPageSlugs.map((slug) => `/${slug}`),
]

const priorityBlogSlugs = new Set([
  "geminid-meteor-shower",
  "total-solar-eclipse-august-2027",
  "astronomical-events-2027",
  "total-solar-eclipse-august-2026",
  "astronomical-events-2026",
  "aurora-forecast-2026",
  "total-lunar-eclipse-march-2026",
  "partial-lunar-eclipse-august-2026",
  "moon-photography-calendar-2026",
  "supermoons-2026",
  "golden-hour-photography-guide",
  "moon-phases-photography",
  "sunset-quality-prediction-guide",
  "weather-patterns-sky-photography",
])

/*
 * Last substantive content change per route (YYYY-MM-DD). Source: `git log -L` on each
 * page's own content block (lib/marketing-content.ts, lib/tracker-pages.tsx), the
 * explicit "Last updated" field of lib/info-pages.tsx, and git history of the page's
 * content file (press kit, iOS 27, Spanish eclipse guides). Template-only changes
 * (shared components, link helpers) are not counted. Update a date only when that
 * page's content substantially changes; a route without an entry fails the build.
 */
const routeModifiedDates: Record<string, string> = {
  "/": "2026-10-06",
  "/blog": "2026-10-06",
  "/sunrise-sunset-app": "2026-11-08",
  "/golden-hour-photography-app": "2026-10-06",
  "/moon-phase-calendar-app": "2026-06-22",
  "/aurora-forecast-app": "2026-06-22",
  "/milky-way-planner": "2026-06-22",
  "/sun-tracker-app": "2026-06-22",
  "/moon-tracker-app": "2026-06-22",
  "/star-tracker-app": "2026-06-09",
  "/press-kit": "2026-04-20",
  "/ios27": "2026-09-14",
  "/privacy": "2026-06-09",
  "/support": "2026-06-09",
  "/contact": "2026-06-09",
  "/about": "2026-06-09",
  "/eclipse-solar-2026-a-coruna": "2026-06-09",
  "/eclipse-solar-2026-burgos": "2026-06-09",
  "/eclipse-solar-2026-palma": "2026-06-09",
  "/fotografiar-eclipse-solar-2026-seguridad": "2026-06-09",
}

function routeLastModified(route: string): Date {
  const date = routeModifiedDates[route]
  if (!date) {
    throw new Error(`sitemap: add a real last-modified date for ${route} to routeModifiedDates`)
  }
  return new Date(`${date}T00:00:00.000Z`)
}

export default function sitemap(): MetadataRoute.Sitemap {

  const staticEntries = staticRoutes.flatMap((route) =>
    getAvailableLocalesForPath(route).map((locale) => ({
      url: localizedUrl(locale, route),
      lastModified: routeLastModified(route),
      changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1 : route === "/blog" ? 0.9 : 0.8,
      alternates: {
        languages: buildLanguageAlternates(route, getAvailableLocalesForPath(route)),
      },
    })),
  )

  const blogEntries = blogArticles.filter((post) => priorityBlogSlugs.has(post.slug)).flatMap((post) => {
    const route = `/blog/${post.slug}`
    const availableLocales = getAvailableLocalesForPath(route)
    return availableLocales.map((locale) => ({
      url: localizedUrl(locale, route),
      lastModified: new Date(articleModifiedDates[post.slug] ?? post.publishDate),
      changeFrequency: "monthly" as const,
      priority: post.slug === "total-solar-eclipse-august-2027" ? 0.9 : 0.75,
      alternates: {
        languages: buildLanguageAlternates(route, availableLocales),
      },
    }))
  })

  const eclipseGuideEntries = eclipseGuideSlugs.map((slug) => ({
    url: localizedUrl("es", `/${slug}`),
    lastModified: routeLastModified(`/${slug}`),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }))

  return [...staticEntries, ...blogEntries, ...eclipseGuideEntries]
}
