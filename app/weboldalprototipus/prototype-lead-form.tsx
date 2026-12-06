'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import styles from './page.module.css'
import { readMetaConsentChoice, trackSuccessfulLead } from '@/lib/analytics'

export default function PrototypeLeadForm() {
  const [status, setStatus] = useState<'idle' | 'contact-error' | 'sending' | 'success' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const payload: Record<string, unknown> = Object.fromEntries(new FormData(form).entries())
    const email = String(payload.contact_email ?? '').trim()
    const phone = String(payload.contact_phone ?? '').trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const phoneDigits = phone.replace(/\D/g, '')
    const validPhone = /^\+?[\d\s().-]+$/.test(phone) && phoneDigits.length >= 7 && phoneDigits.length <= 15
    if (!validEmail && !validPhone) {
      setStatus('contact-error')
      form.querySelector<HTMLInputElement>('#contact-email')?.focus()
      return
    }
    setStatus('sending')
    const measurementConsent = readMetaConsentChoice() === 'accepted'
    const eventId = measurementConsent ? crypto.randomUUID() : ''
    payload.measurement_consent = measurementConsent
    payload.event_id = eventId

    try {
      const response = await fetch('/api/weboldalprototipus/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) throw new Error('submission_failed')
      if (measurementConsent) trackSuccessfulLead(eventId)
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <div className={styles.formSuccess} role="status" aria-live="polite">
      <p className={styles.eyebrow}>Köszönöm a jelentkezést</p>
      <h2>Elkészítem a prototípust.</h2>
      <p className={styles.formIntro}>A személyre szabott első változattal 4 napon belül jelentkezem.</p>
    </div>
  }

  return (
    <form onSubmit={submit} onChange={() => status === 'contact-error' && setStatus('idle')}>
      <div className={styles.honeypot} aria-hidden="true"><label htmlFor="company-website">Hagyd üresen ezt a mezőt</label><input id="company-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <div className={styles.field}><label htmlFor="business">Vállalkozás neve</label><input id="business" name="business" type="text" autoComplete="organization" placeholder="Például: Kovács Építő Kft." maxLength={160} required /></div>
      <div className={styles.field}><label htmlFor="current-presence">Jelenlegi weboldal vagy közösségi oldal linkje</label><input id="current-presence" name="current_presence" type="url" inputMode="url" placeholder="https://…" maxLength={2048} required /><p className={styles.hint}>Ha nincs weboldalad, add meg a Facebook-, Instagram- vagy bármely másik oldalad linkjét, ahol jelen vagy.</p></div>
      <div className={styles.field}><label htmlFor="goal">Mit szeretnél elérni az új weboldallal?</label><textarea id="goal" name="goal" placeholder="Például: több ajánlatkérést, új szolgáltatás bemutatását…" maxLength={3000} required /></div>
      <div className={styles.field}><label htmlFor="contact-name">Neved</label><input id="contact-name" name="contact_name" type="text" autoComplete="name" placeholder="Teljes név" maxLength={120} required /></div>
      <div className={styles.field}><label htmlFor="contact-email">E-mail-cím</label><input id="contact-email" name="contact_email" type="email" autoComplete="email" placeholder="nev@pelda.hu" maxLength={254} /></div>
      <div className={styles.field}><label htmlFor="contact-phone">Telefonszám</label><input id="contact-phone" name="contact_phone" type="tel" autoComplete="tel" placeholder="+36 30 123 4567" maxLength={32} /><p className={styles.hint}>Adj meg e-mail-címet vagy telefonszámot. Legalább az egyik szükséges.</p></div>
      {status === 'contact-error' && <p className={styles.formError} role="alert">A jelentkezéshez adj meg egy érvényes e-mail-címet vagy telefonszámot.</p>}
      <button className={styles.submit} type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Küldés folyamatban…' : 'Jelentkezem az ingyenes prototípusra'}</button>
      {status === 'error' && <p className={styles.formError} role="alert">Most nem sikerült elküldeni a jelentkezést. Kérlek, próbáld meg újra, vagy írj a tamas@kiszelymarketing.com címre.</p>}
      <p className={styles.privacy}>Az adataidat a jelentkezésed és a kapcsolatfelvétel érdekében használjuk. Részletek az <Link href="/hu/adatkezeles/">adatkezelési tájékoztatóban</Link>.</p>
      <p className={styles.reviewNote}><strong>Mi történik ezután?</strong> A megadott információkból elkészítem a személyre szabott prototípust. 4 napon belül jelentkezem vele, utána pedig te döntöd el, szeretnéd-e véglegesíteni a weboldalt.</p>
    </form>
  )
}
