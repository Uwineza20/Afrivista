import { site, tr } from '../i18n.mjs';
import { page, pageHero, bookingForm, icons } from '../layout.mjs';

export default function contactPage() {
  const body = `
<section class="section">
  <div class="wrap contact">
    <div class="contact__form">
      <h2 class="h2">${tr('Request a booking')}</h2>
      <p class="section__lead">${tr('Fill in what you know. A planner replies within one working day with availability and a quote.')}</p>
      ${bookingForm('pg', null, { full: true })}
    </div>
    <aside class="contact__aside" aria-label="${tr('Other ways to reach us')}">
      <div class="contact__card">
        <h2 class="h3">${tr('Prefer to talk?')}</h2>
        <ul class="contact__list">
          <li><a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener">${icons.whatsapp}<span><strong>WhatsApp</strong>${site.phone}</span></a></li>
          <li><a href="mailto:${site.email}">${icons.mail}<span><strong>${tr('Email')}</strong>${site.email}</span></a></li>
          <li><span class="contact__static">${icons.pin}<span><strong>${tr('Office')}</strong>${site.office}</span></span></li>
          <li><span class="contact__static">${icons.clock}<span><strong>${tr('Hours')}</strong>${site.hours}</span></span></li>
        </ul>
      </div>
      <div class="contact__card contact__card--ink">
        <h2 class="h3">${tr('What happens next')}</h2>
        <ol class="mini-steps">
          <li>${tr('We check lodge and permit availability for your dates.')}</li>
          <li>${tr('You get a plan and quote by email.')}</li>
          <li>${tr('Change anything you like — revisions are free.')}</li>
          <li>${tr('Pay a deposit to confirm.')}</li>
        </ol>
      </div>
    </aside>
  </div>
</section>`;

  return page({
    key: 'contact',
    path: '/contact/',
    title: tr('Contact & Book'),
    description: tr('Request a safari booking or talk to a planner by WhatsApp or email. We reply within one working day.'),
    image: '1682773083896-95176d8aecf8',
    overHero: true,
    body:
      pageHero({
        photo: '1682773083896-95176d8aecf8',
        title: tr('Contact & Book'),
        lead: tr('Send a request, or message a planner directly. No payment until your plan is confirmed.'),
        caption: tr('On the road between parks'),
      }) + body,
  });
}
