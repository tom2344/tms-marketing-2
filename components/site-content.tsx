'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { RoiCalculator } from '@/components/roi-calculator'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

const mapGreenUrl = '/images/map-green.webp'
const mapRedUrl = '/images/map-red.webp'
const founderUrl = '/images/tamas-founder.webp'

const webFeatures = [
  ['Egyedi dizájn', 'Az Ön vállalkozásához és célközönségéhez igazított megjelenés, nem sablon, hanem személyre szabott arculat.'],
  ['Mobilbarát kialakítás', 'Minden eszközön jól működő, gyorsan betöltődő oldal, amely telefonról is kényelmesen használható.'],
  ['Kapcsolatfelvételi űrlap', 'Egyszerű, megbízható űrlap, amelyen keresztül az érdeklődők könnyen üzenetet küldhetnek.'],
  ['Foglalási rendszerek', 'Időpontfoglalás és ajánlatkérés, ha a vállalkozásának erre van szüksége.'],
  ['SEO alapok', 'Technikai és tartalmi alapok a jobb online megtalálhatóságért.'],
  ['Gyors betöltés', 'Optimalizált oldal, amely nem veszíti el a látogatókat.'],
]

const industries = [
  ['Villanyszerelők', 'Marketing villanyszerelőknek'],
  ['Klímaszerelők', 'Marketing klímaszerelőknek'],
  ['Burkolók', 'Marketing burkolóknak'],
  ['Autószervizek', 'Marketing autószervizeknek'],
  ['Vízvezeték-szerelők', 'Marketing vízvezeték-szerelőknek'],
  ['Tetőfedők / tetőjavítás', 'Marketing tetőfedőknek és tetőjavítóknak'],
  ['Ácsok', 'Marketing ácsoknak'],
  ['Bádogosok', 'Marketing bádogosoknak'],
  ['Duguláselhárítók', 'Marketing duguláselhárítóknak'],
  ['Favágók', 'Marketing favágóknak'],
  ['Fürdőszoba-felújítók', 'Marketing fürdőszoba-felújítóknak'],
  ['Gipszkartonosok', 'Marketing gipszkartonosoknak'],
  ['Kerítésépítők', 'Marketing kerítésépítőknek'],
  ['Kertépítők', 'Marketing kertépítőknek'],
  ['Kőművesek', 'Marketing kőműveseknek'],
  ['Lakásfelújítók', 'Marketing lakásfelújítóknak'],
  ['Napelem-telepítők', 'Marketing napelem-telepítőknek'],
  ['Nyílászáró-beépítők', 'Marketing nyílászáró-beépítőknek'],
  ['Térkövezők', 'Marketing térkövezőknek'],
  ['Zárszervizek', 'Marketing zárszervizeknek'],
] as const

const roadmap = [
  ['ALAPOK', '1–14. nap', [['1. nap', 'Audit. Átvizsgáljuk a Google Cégprofilját, és pontosan megmutatjuk, mi nincs rendben vele.'], ['3. nap', 'A kategóriákat, szolgáltatásokat és szolgáltatási területet azokhoz a keresésekhez igazítjuk, amelyeket az ügyfelek valóban használnak.'], ['7. nap', 'A szükséges profilbeállításokat és területi struktúrát rendbe tesszük.'], ['14. nap', 'A szükséges weboldal-oldalak elkészülnek vagy optimalizálva lesznek, és összekapcsoljuk őket a Google Cégprofillal.']]],
  ['TEKINTÉLY', '15–45. nap', [['21. nap', 'Elindulnak a rendszeres Google Cégprofil-frissítések a fontos szolgáltatási területekre és munkákra építve.'], ['30. nap', 'Elindítjuk az értékelésgyűjtési folyamatot, hogy az elégedett ügyfelek tapasztalatai is erősítsék a vállalkozás hitelességét.'], ['45. nap', 'Átnézzük a térképes versenytársakat, és ha egyértelműen szabálytalan vagy megtévesztő profilokat találunk, a Google hivatalos rendszerén keresztül jelezzük őket.']]],
  ['TOP 3', '46–90. nap', [['60. nap', 'A cél, hogy egyre több fontos keresésnél megjelenjen a vállalkozás a Google Térkép első találatai között.'], ['75. nap', 'Erősítjük és követjük a helyezéseket a megállapodott szolgáltatási terület fontos pontjain és keresésein.'], ['90. nap', 'Top 3 — vagy minden addig befizetett forintot visszakap.']]],
] as const

const faqs = [
  ['Mit jelent pontosan a Google Térkép Top 3?', 'Top 3 helyezést a Google Térkép találatai között azokra a keresésekre, amelyeket az ügyfelei valóban beírnak, a szolgáltatási területén belül. A keresőkifejezéseket és a területet kezdés előtt közösen meghatározzuk és írásban rögzítjük.'],
  ['Mit tartalmaz a 300.000 Ft-os induló munka?', 'Teljes versenytárselemzést, weboldal-optimalizálást, Google Cégprofil-optimalizálást, kétheti frissítéseket, helyezéskövetést és magas minőségű backlinkeket.'],
  ['Mit tartalmaz a 35.000 Ft-os havi fenntartás?', 'A megbeszélt Google Cégprofil-frissítéseket, helyezéskövetést, a szükséges optimalizálásokat és a folyamatos munkát a Top 3 helyezés eléréséig és megtartásáig.'],
  ['Mi történik, ha 90 nap alatt nem érjük el a megbeszélt Top 3 helyezést?', 'Ha addig nem érjük el a megbeszélt Top 3 helyezést, Ön nem fizet tovább, és az addig befizetett teljes összeget visszafizetjük. Nincs kilépési díj, nincs vita, minden addig befizetett forintot visszakap.'],
  ['Milyen hozzáférést kell adnom?', 'Hozzáférést a Google Cégprofiljához és a weboldalához, egy telefonszámot, amelyet valóban felvesznek, valamint képeket az elvégzett munkákról. Az első két hétben nagyjából egy órát kérünk az idejéből.'],
  ['Mennyi idő alatt készül el egy weboldal?', 'Egy egyszerűbb bemutatkozó weboldal általában 1–2 hét alatt elkészül. A pontos idő a tartalom és a funkciók mennyiségétől függ.'],
]

function Intro({ label, title }: { label: string; title: string }) {
  return <div className="flex max-w-3xl flex-col gap-4"><p className="eyebrow">{label}</p><h2 className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-6xl">{title}</h2></div>
}

export function SiteContent() {
  return <>
    <SiteHeader />

    <main id="top">
      <section className="site-shell grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24"><div className="flex flex-col items-start gap-7"><p className="eyebrow">Marketing kisvállalkozásoknak Magyarországon</p><h1 className="font-serif text-5xl leading-[.98] tracking-[-.045em] text-balance sm:text-6xl lg:text-8xl">Top 3 a Google Térképen 90 napon belül.</h1><p className="max-w-xl text-lg leading-relaxed text-muted-foreground"><strong>Vagy minden forintot visszakap.</strong><br />A helyi keresések 85%-a a Google Térkép első 3 találatához kerül. Ha nincs az első 3-ban, gyakorlatilag láthatatlan.</p><div className="flex flex-wrap gap-3"><a href="/hu/#kapcsolat" className="button-primary">Kérek ingyenes konzultációt <ArrowRight data-icon="inline-end" /></a><a href="/hu/#kalkulator" className="button-outline">Számolja ki a lehetőséget</a></div></div><div className="relative overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-xl"><Image src={mapGreenUrl} alt="Google Térkép Top 3 láthatóság szemléltetése" width={1624} height={969} sizes="(max-width: 1023px) calc(100vw - 40px), 47vw" className="h-auto w-full rounded-xl" priority /><div className="absolute bottom-7 left-7 rounded-xl bg-background/95 p-4 shadow-lg"><p className="text-xs font-bold uppercase tracking-wider text-primary">Cél</p><p className="font-serif text-2xl">Top 3 helyezés</p><p className="text-sm text-muted-foreground">90 napon belül</p></div></div></section>

      <RoiCalculator />

      <section className="section muted-section"><div className="site-shell flex flex-col gap-5"><Intro label="A valódi probléma" title="Nem csörög a telefonja." /><div className="max-w-3xl text-xl leading-relaxed md:text-3xl"><p>Nem az árai miatt.</p><p>Nem az értékelései miatt.</p><p>Hanem azért, mert szinte senki nem jut túl a Google Térkép első 3 találatán.</p><p className="font-bold text-primary">És Ön nincs köztük.</p></div></div></section>

      <section id="top3" className="section bg-foreground text-background"><div className="site-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"><div className="flex flex-col gap-6"><p className="eyebrow text-accent">Google Térkép Top 3</p><h2 className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-6xl">A szolgáltatás, ami a fő ajánlatunk.</h2><p className="leading-relaxed text-background/70">A Google Cégprofilt és a weboldalt úgy optimalizáljuk, hogy a szolgáltatási területén azok találjanak Önre, akik az Ön szolgáltatását keresik.</p><ul className="flex flex-col gap-3">{['Teljes versenytárselemzés', 'Teljes weboldal-optimalizálás', 'Google Cégprofil-optimalizálás', 'Kétheti frissítések', 'A fő keresőkifejezés helyezésének követése', 'Magas minőségű backlinkek'].map(item => <li key={item} className="flex items-center gap-3"><Check className="size-5 text-accent" /><span>{item}</span></li>)}</ul><div className="border-t border-background/20 pt-5"><p className="text-sm text-background/60">Egyszeri díj</p><p className="font-serif text-4xl">300.000 Ft</p><p className="mt-2 text-sm text-background/60">Fenntartási díj: <strong className="text-background">35.000 Ft / hónap</strong></p></div><div className="flex flex-wrap gap-3"><a href="/hu/#kapcsolat" className="button-light">Kérek ingyenes konzultációt <ArrowRight data-icon="inline-end" /></a><Link href="/hu/google-terkep-top-3/" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-background/30 px-5 text-sm font-bold text-background hover:bg-background/10">Részletesen a szolgáltatásról</Link></div></div><div className="rounded-2xl bg-background p-3"><Image src={mapRedUrl} alt="Példa Google Térkép láthatóságra" width={1624} height={969} sizes="(max-width: 1023px) calc(100vw - 40px), 52vw" className="w-full rounded-xl" /></div></div></section>

      <section className="section"><div className="site-shell grid gap-8 lg:grid-cols-3"><div className="lg:col-span-1"><Intro label="A garancia" title="90 nap. Top 3." /><p className="mt-5 text-xl font-semibold text-primary">Vagy minden forintot visszakap.</p></div><div className="grid gap-8 md:grid-cols-3 lg:col-span-2"><article><h3 className="text-xl font-bold">Mit jelent pontosan a Top 3?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Top 3 helyezés a Google Térkép találatai között azokra a keresésekre, amelyeket az ügyfelei valóban beírnak, a szolgáltatási területén belül. A pontos keresőkifejezéseket és a területet még a kezdés előtt, a konzultáción közösen meghatározzuk és írásban rögzítjük.</p></article><article><h3 className="text-xl font-bold">Mi történik a 91. napon?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Ha addig nem érjük el a megbeszélt Top 3 helyezést, Ön nem fizet tovább, és az addig befizetett teljes összeget visszafizetjük. Nincs kilépési díj, nincs vita, minden addig befizetett forintot visszakap.</p></article><article><h3 className="text-xl font-bold">Mire van szükségünk Öntől?</h3><p className="mt-3 leading-relaxed text-muted-foreground">Hozzáférést a Google Cégprofiljához és a weboldalához, egy telefonszámot, amelyet valóban felvesznek, valamint képeket az elvégzett munkákról. Az első két hétben nagyjából egy órát kérünk az idejéből.</p></article></div></div></section>

      <section id="folyamat" className="section muted-section"><div className="site-shell flex flex-col gap-12"><div className="grid gap-5 lg:grid-cols-[1fr_.8fr]"><Intro label="A 90 napos terv" title="Kilencven nap, előre megtervezve." /><p className="self-end leading-relaxed text-muted-foreground">Nincs rejtély, és nincs olyan havi riport, tele grafikonokkal, amelyeket senki nem olvas el. Pontosan tudja, mi történik és mikor.</p></div><div className="grid gap-6 lg:grid-cols-3">{roadmap.map(([phase, range, items]) => <article key={phase} className="rounded-2xl border border-border bg-background p-6 lg:p-7"><div className="flex items-baseline justify-between gap-3 border-b border-border pb-5"><h3 className="font-serif text-3xl text-primary">{phase}</h3><span className="text-sm font-bold text-muted-foreground">{range}</span></div><div className="mt-5 flex flex-col gap-5">{items.map(([day, text]) => <div key={day}><p className="font-bold">{day}</p><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div></article>)}</div></div></section>

      <section className="section"><div className="site-shell grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]"><div><Intro label="Példa / illusztráció" title="Lássa pontosan, hol találják meg a Google Térképen" /></div><div className="grid gap-5 sm:grid-cols-2"><div><Image src={mapRedUrl} alt="Gyenge láthatóság szemléltetése" width={1624} height={969} sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 46vw, 27vw" className="rounded-xl border border-border" /><p className="mt-3 font-bold">Gyenge láthatóság</p></div><div><Image src={mapGreenUrl} alt="Javult láthatóság szemléltetése" width={1624} height={969} sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 46vw, 27vw" className="rounded-xl border border-border" /><p className="mt-3 font-bold">Javult láthatóság</p></div></div></div></section>

      <section id="weboldal" className="section"><div className="site-shell flex flex-col gap-12"><div className="grid gap-8 lg:grid-cols-[1fr_.7fr]"><Intro label="Weboldal készítés" title="Professzionális weboldal-készítés" /><div className="self-end"><p className="leading-relaxed text-muted-foreground">Egy jól megtervezett weboldal nem dísz, hanem üzleti eszköz, amely bemutatja a szolgáltatásait és megkönnyíti a kapcsolatfelvételt.</p><Link href="/hu/weboldal-keszites-budapest/" className="mt-4 inline-flex font-bold text-primary hover:underline">Weboldal-készítés Budapesten és országosan <ArrowRight className="ml-2 size-4" /></Link><Link href="/hu/tudastar/legjobb-weboldalkeszito-magyarorszagon/" className="mt-3 flex w-fit font-bold text-primary hover:underline">Hogyan válasszon weboldalkészítőt? <ArrowRight className="ml-2 size-4" /></Link></div></div><div className="grid gap-px border-y border-border bg-border md:grid-cols-2 lg:grid-cols-3">{webFeatures.map(([title, text], i) => <article key={title} className="flex min-h-64 flex-col justify-between gap-8 bg-background p-7 lg:p-9"><span className="font-serif text-3xl text-primary">0{i + 1}</span><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{text}</p></div></article>)}</div></div></section>

      <section id="arak" className="section muted-section"><div className="site-shell flex flex-col gap-12"><div className="flex max-w-3xl flex-col gap-4"><p className="eyebrow">Árak</p><h2 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">Átlátható csomagok.</h2><p className="text-lg leading-relaxed text-muted-foreground">A Google Térkép Top 3 a fő ajánlatunk. A weboldal készítés külön szolgáltatás, a kettő díjai nem keverednek.</p></div><div className="grid gap-5 lg:grid-cols-3"><article className="price-card featured"><p className="eyebrow">Fő ajánlat</p><h3>Google Térkép Top 3</h3><strong>300.000 Ft</strong><p>Egyszeri induló díj a teljes optimalizálási munkára.</p><p className="text-sm font-bold text-primary">Fenntartás: 35.000 Ft / hónap</p><ul>{['Teljes versenytárselemzés', 'Teljes weboldal-optimalizálás', 'Google Cégprofil-optimalizálás', 'Kétheti frissítések', 'Helyezéskövetés', 'Magas minőségű backlinkek'].map(x => <li key={x}><Check />{x}</li>)}</ul><a href="/hu/#kapcsolat" className="button-primary">Konzultációt kérek <ArrowRight data-icon="inline-end" /></a></article><article className="price-card"><p className="eyebrow">Weboldal</p><h3>Starter</h3><strong>160.000–200.000 Ft</strong><p>Professzionális, mobilbarát bemutatkozó weboldal.</p><p><strong>Minden fontos elem egy oldalon.</strong> Az ajánlat, a bemutatkozás és a kapcsolatfelvétel egyetlen, könnyen átlátható oldalon jelenik meg.</p><ul>{['Egyedi dizájn', 'Mobilbarát kialakítás', 'Kapcsolatfelvételi űrlap', 'SEO alapok'].map(x => <li key={x}><Check />{x}</li>)}</ul><a href="/hu/#kapcsolat" className="button-outline">Ajánlatot kérek <ArrowRight data-icon="inline-end" /></a></article><article className="price-card"><p className="eyebrow">Weboldal</p><h3>Premium</h3><strong>250.000 Ft+</strong><p>Összetettebb igényekre, több oldallal és funkcióval.</p><p><strong>Külön aloldalak minden fontos témának.</strong> A szolgáltatások, a vállalkozás bemutatása és a korábbi munkák külön oldalakon kaphatnak helyet.</p><ul>{['Több aloldal', 'Egyedi funkciók', 'Foglalási rendszerek', 'Fejlett SEO alapok'].map(x => <li key={x}><Check />{x}</li>)}</ul><a href="/hu/#kapcsolat" className="button-outline">Ajánlatot kérek <ArrowRight data-icon="inline-end" /></a></article></div></div></section>

      <section id="iparagak" className="section"><div className="site-shell flex flex-col gap-10"><Intro label="Iparágak" title="Szakterületek" /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map(([title, description]) => <div key={title} className="rounded-xl border border-border bg-card p-4"><p className="font-bold">{title}</p><p className="mt-1 text-sm text-muted-foreground">{description}</p></div>)}</div></div></section>

      <section className="section"><div className="site-shell grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]"><div className="overflow-hidden rounded-2xl"><Image src={founderUrl} alt="Tamás, a Kiszely Marketing alapítója" width={1122} height={1402} sizes="(max-width: 1023px) calc(100vw - 40px), 40vw" className="w-full object-cover" /></div><div className="flex flex-col gap-5"><p className="eyebrow">Tamás</p><h2 className="font-serif text-4xl leading-tight md:text-6xl">Személyes figyelem. Átlátható munka.</h2><p className="text-lg leading-relaxed text-muted-foreground">Tamás, a Kiszely Marketing alapítója.</p><a href="/hu/#kapcsolat" className="button-primary self-start">Beszéljük át <ArrowRight data-icon="inline-end" /></a></div></div></section>

      <section className="section"><div className="site-shell"><div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"><p className="eyebrow">Facebook-vélemények</p><h2 className="font-serif text-4xl leading-tight tracking-tight text-balance md:text-6xl">Visszajelzések az együttműködésről.</h2></div><div className="mt-12 grid gap-6 md:grid-cols-2"><figure className="flex min-h-64 flex-col rounded-2xl border-t-4 border-primary bg-muted/55 p-8 md:p-10"><span aria-hidden="true" className="font-serif text-7xl leading-none text-primary/50">“</span><blockquote className="mt-4 text-xl leading-relaxed">„Nagyon profi, ajánlom mindenkinek, aki weboldalt vagy olyan marketingest szeretne, aki ténylegesen új ügyfeleket szerez.”</blockquote></figure><figure className="flex min-h-64 flex-col rounded-2xl border-t-4 border-primary bg-muted/55 p-8 md:p-10"><span aria-hidden="true" className="font-serif text-7xl leading-none text-primary/50">“</span><blockquote className="mt-4 text-xl leading-relaxed">„Gyors és megbízható a srác. Rövid határidőn belül készített el egy igényes weboldalt.”</blockquote></figure></div><div className="mt-10 flex justify-center"><a href="https://www.facebook.com/profile.php?id=61580542712105&sk=reviews" target="_blank" rel="noopener noreferrer" className="button-outline">További értékelések a Facebookon <ArrowRight className="ml-2 size-4" /></a></div></div></section>

      <section className="section muted-section"><div className="site-shell flex max-w-4xl flex-col gap-8"><Intro label="Gyakori kérdések" title="Amit érdemes tudni az indulás előtt." />{faqs.map(([q, a]) => <details key={q} className="group border-t border-border py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold">{q}<ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" /></summary><p className="max-w-3xl pt-4 leading-relaxed text-muted-foreground">{a}</p></details>)}</div></section>

      <section id="kapcsolat" className="section"><div className="site-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div className="flex flex-col gap-5"><p className="eyebrow">Kapcsolat</p><h2 className="font-serif text-4xl leading-tight md:text-6xl">Beszéljük át, mire van szüksége az online jelenlétben.</h2><p className="text-lg leading-relaxed text-muted-foreground">Írja meg röviden, mivel foglalkozik és milyen weboldalt vagy online megoldást szeretne. Tamás személyesen válaszol a megkeresésére.</p><div className="border-t border-border pt-5 text-sm"><p className="font-bold">E-mail</p><a href="mailto:tamas@kiszelymarketing.com" className="text-primary hover:underline">tamas@kiszelymarketing.com</a></div></div><ContactForm language="hu" /></div></section>
    </main>

    <SiteFooter />
  </>
}
