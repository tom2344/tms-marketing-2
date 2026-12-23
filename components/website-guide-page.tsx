import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleCard, ContactBand, ContentPage, PageHero, SectionHeading } from '@/components/content-page'
import { JsonLd, breadcrumbData } from '@/components/seo-json-ld'

const siteUrl = 'https://www.kiszelymarketing.com'
const published = '2026-10-08'

export function websiteGuideMetadata({ slug, title, description, datePublished = published, dateModified = datePublished }: { slug: string; title: string; description: string; datePublished?: string; dateModified?: string }): Metadata {
  const canonicalUrl = `${siteUrl}/hu/tudastar/${slug}/`
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: { title, description, url: canonicalUrl, siteName: 'Kiszely Marketing', locale: 'hu_HU', type: 'article', publishedTime: datePublished, modifiedTime: dateModified, authors: [`${siteUrl}/hu/rolunk/`], images: [{ url: '/images/og-image.webp', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og-image.webp'] },
    robots: { index: true, follow: true },
  }
}

type GuideSection = {
  eyebrow: string
  title: string
  paragraphs: readonly string[]
  points?: readonly string[]
  links?: readonly { href: string; label: string }[]
  table?: { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[] }
}

type GuideQuestion = {
  question: string
  answer: string
}

type RelatedGuide = {
  href: string
  title: string
  description: string
}

type Source = {
  href: string
  label: string
}

export function WebsiteGuidePage({
  slug,
  title,
  description,
  readTime,
  introduction,
  sections,
  questions,
  related,
  sources = [],
  contactTitle,
  datePublished = published,
  dateModified = datePublished,
  service = { title: 'A pontos terjedelem az üzleti céllal kezdődik.', description: 'A Starter és Premium csomag tartalmát, a szükséges funkciókat, a határidőt és a végleges díjat minden projekt előtt írásban rögzítjük.', href: '/hu/weboldal-keszites-budapest/', label: 'Weboldalcsomagok és árak' },
  secondaryAction = { href: '/hu/kapcsolat/', label: 'Ajánlatot kérek' },
  contactDescription = 'Írja meg röviden, milyen vállalkozáshoz és milyen céllal készülne az oldal. A következő lépést, a szükséges tartalmat és a várható terjedelmet az egyeztetésen pontosítjuk.',
}: {
  slug: string
  title: string
  description: string
  readTime: string
  introduction: string
  sections: readonly GuideSection[]
  questions: readonly GuideQuestion[]
  related: readonly RelatedGuide[]
  sources?: readonly Source[]
  contactTitle: string
  datePublished?: string
  dateModified?: string
  service?: { title: string; description: string; href: string; label: string }
  contactDescription?: string
  secondaryAction?: { href: string; label: string }
}) {
  const canonicalUrl = `${siteUrl}/hu/tudastar/${slug}/`
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    inLanguage: 'hu-HU',
    datePublished,
    dateModified,
    author: { '@type': 'Person', '@id': `${siteUrl}/#founder`, name: 'Tamás', url: `${siteUrl}/hu/rolunk/` },
    publisher: { '@id': `${siteUrl}/#organization` },
    image: `${siteUrl}/images/og-image.webp`,
  }

  return (
    <ContentPage>
      <main>
        <PageHero
          eyebrow={`Tudástár · ${readTime}`}
          title={title}
          lead={<><p>{introduction}</p><p className="mt-4 text-base">Szerző: Tamás · Frissítve: <time dateTime={dateModified}>{new Intl.DateTimeFormat('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${dateModified}T00:00:00Z`))}</time></p></>}
          breadcrumbs={[{ label: 'Kezdőlap', href: '/hu/' }, { label: 'Tudástár', href: '/hu/tudastar/' }, { label: title }]}
        />

        <article>
          {sections.map((section, index) => (
            <section key={section.title} className={`section ${index % 2 === 1 ? 'muted-section' : ''}`}>
              <div className="site-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
                <SectionHeading eyebrow={section.eyebrow} title={section.title} />
                <div className="min-w-0 space-y-5 text-lg leading-relaxed text-muted-foreground">
                  {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  {section.points && (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {section.points.map(point => <li key={point} className="rounded-2xl border border-border bg-card p-5 text-base text-foreground">{point}</li>)}
                    </ul>
                  )}
                  {section.links && <div className="flex flex-col items-start gap-2 text-base">{section.links.map(link => <Link key={link.href} href={link.href} className="text-primary underline underline-offset-4">{link.label}</Link>)}</div>}
                  {section.table && <div className="overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-primary" role="region" aria-label={section.table.caption} tabIndex={0}><table className="w-full min-w-[32rem] text-left text-base"><caption className="bg-card p-5 text-left font-semibold text-foreground">{section.table.caption}</caption><thead className="bg-muted text-foreground"><tr>{section.table.columns.map(column => <th key={column} scope="col" className="p-4 font-bold">{column}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-t border-border bg-card">{row.map((cell, index) => index === 0 ? <th key={index} scope="row" className="p-4 font-semibold text-foreground">{cell}</th> : <td key={index} className="p-4 align-top">{cell}</td>)}</tr>)}</tbody></table></div>}
                </div>
              </div>
            </section>
          ))}

          <section className={`section ${sections.length % 2 === 1 ? 'muted-section' : ''}`}>
            <div className="site-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
              <SectionHeading eyebrow="Gyakori kérdések" title="Rövid válaszok a döntéshez." />
              <div className="space-y-7">
                {questions.map(item => <section key={item.question}><h2 className="text-xl font-bold">{item.question}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{item.answer}</p></section>)}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="site-shell max-w-4xl">
              <p className="eyebrow">Kapcsolódó szolgáltatás</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{service.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{service.description}</p>
              {sources.length > 0 && <div className="mt-8 rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">További források:</strong>{' '}{sources.map((source, index) => <span key={source.href}>{index > 0 && ' · '}<a href={source.href} target="_blank" rel="noreferrer" className="text-primary underline">{source.label}</a></span>)}</div>}
              <div className="mt-8 flex flex-wrap gap-3"><Link href={service.href} className="button-primary">{service.label}</Link><Link href={secondaryAction.href} className="button-outline">{secondaryAction.label}</Link></div>
            </div>
          </section>

          <section className="section muted-section">
            <div className="site-shell flex flex-col gap-8">
              <SectionHeading eyebrow="Kapcsolódó útmutatók" title="Folytassa azzal, ami most segíti a döntését." />
              <div className="grid gap-5 md:grid-cols-2">{related.map(item => <ArticleCard key={item.href} {...item} />)}</div>
            </div>
          </section>
        </article>

        <ContactBand title={contactTitle} description={contactDescription} />
      </main>
      <JsonLd data={articleData} />
      <JsonLd data={breadcrumbData([{ name: 'Kezdőlap', url: `${siteUrl}/hu/` }, { name: 'Tudástár', url: `${siteUrl}/hu/tudastar/` }, { name: title, url: canonicalUrl }])} />
    </ContentPage>
  )
}
