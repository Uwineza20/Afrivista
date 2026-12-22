import { site } from '../data.mjs';
import { page, pageHero, bookingForm, icons } from '../layout.mjs';

export default function contactPage() {
  const body = `
<section class="section">
  <div class="wrap contact">
    <div class="contact__form">
      <h2 class="h2">Request a booking</h2>
      <p class="section__lead">Fill in what you know. A planner replies within one working day with availability and a quote.</p>
      ${bookingForm('pg', null, { full: true })}
    </div>
    <aside class="contact__aside" aria-label="Other ways to reach us">
      <div class="contact__card">
        <h2 class="h3">Prefer to talk?</h2>
        <ul class="contact__list">
          ${site.whatsappLines
            .map((w) => `<li><a href="https://wa.me/${w.wa}" target="_blank" rel="noopener">${icons.whatsapp}<span><strong>WhatsApp · ${w.label}</strong>${w.number}</span></a></li>`)
            .join('')}
          <li><a href="tel:${site.phone.replace(/\s/g, '')}">${icons.phone}<span><strong>Call</strong>${site.phone}</span></a></li>
          <li><a href="mailto:${site.email}">${icons.mail}<span><strong>Email</strong>${site.email}</span></a></li>
          <li><span class="contact__static">${icons.pin}<span><strong>Office</strong>${site.office}</span></span></li>
          <li><span class="contact__static">${icons.clock}<span><strong>Hours</strong>${site.hours}</span></span></li>
        </ul>
      </div>
      <div class="contact__card contact__card--ink">
        <h2 class="h3">What happens next</h2>
        <ol class="mini-steps">
          <li>We check lodge and permit availability for your dates.</li>
          <li>You get a plan and quote by email.</li>
          <li>Change anything you like — revisions are free.</li>
          <li>Pay a deposit to confirm.</li>
        </ol>
      </div>
    </aside>
  </div>
</section>`;

  return page({
    key: 'contact',
    path: '/contact/',
    title: 'Contact & Book',
    description: 'Request a safari booking or talk to a planner by WhatsApp, phone or email. We reply within one working day.',
    image: '1489493887464-892be6d1daae',
    overHero: true,
    body:
      pageHero({
        photo: '1489493887464-892be6d1daae',
        title: 'Contact & Book',
        lead: 'Send a request, or message a planner directly. No payment until your plan is confirmed.',
        caption: 'On the road between parks',
      }) + body,
  });
}
