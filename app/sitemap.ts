import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://www.kiszelymarketing.com'
  const lastModified = new Date('2026-10-04T00:00:00+03:00')
  const homepageModified = new Date('2026-10-28T00:00:00+03:00')
  const mapsServiceModified = new Date('2026-11-29T00:00:00+02:00')
  const websiteContentModified = new Date('2026-10-08T00:00:00+03:00')
  const websiteServiceModified = new Date('2026-12-21')
  const businessProfileGuideModified = new Date('2026-11-07')
  const bestCreatorGuideModified = new Date('2026-12-21')
  const profileCreationModified = new Date('2026-12-22')
  const acquisitionContentModified = new Date('2026-10-31')
  const websitePricingGuideModified = new Date('2026-12-22')

  return [
    { url: `${siteUrl}/hu/`, lastModified: homepageModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/hu/google-terkep-top-3/`, lastModified: mapsServiceModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/hu/weboldal-keszites-budapest/`, lastModified: websiteServiceModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/hu/weboldal-felujitas/`, lastModified: acquisitionContentModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/hu/tudastar/`, lastModified: acquisitionContentModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/google-cegprofil-letrehozasa/`, lastModified: profileCreationModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/google-terkep-rangsorolas/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/google-cegprofil-optimalizalas/`, lastModified: businessProfileGuideModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/organikus-talalat-vagy-google-terkep/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/google-cegprofil-kategoria-valasztas/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/szolgaltatasi-terulet-beallitas/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/helyi-helyezesmero-racs/`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/weboldal-keszites-arak-2026/`, lastModified: websitePricingGuideModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/egyoldalas-vagy-tobboldalas-weboldal/`, lastModified: websiteContentModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/mennyi-ido-alatt-keszul-el-egy-weboldal/`, lastModified: websiteContentModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/keresobarat-weboldal-mit-jelent/`, lastModified: websiteContentModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/weboldal-keszites-elokeszites/`, lastModified: websiteContentModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/legjobb-weboldalkeszito-magyarorszagon/`, lastModified: bestCreatorGuideModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/tudastar/legjobb-marketing-ugynokseg-kisvallalkozasoknak-magyarorszagon/`, lastModified: new Date('2026-10-19'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/hu/modszertan/`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/hu/rolunk/`, lastModified: new Date('2026-12-23'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${siteUrl}/hu/kapcsolat/`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${siteUrl}/hu/adatkezeles/`, lastModified: new Date('2026-10-30'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteUrl}/hu/aszf/`, lastModified: new Date('2026-10-30'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteUrl}/hu/ugyfelszolgalat/`, lastModified: new Date('2026-10-30'), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${siteUrl}/hu/fizetes-lemondas-visszaterites/`, lastModified: new Date('2026-10-18'), changeFrequency: 'yearly', priority: 0.2 },
  ]
}
