import { useRef, useState } from 'react';
import { AREAS, SERVICES, WHATSAPP_URL } from '../data.js';
import { ArrowUpRight } from '../icons.jsx';

const PHONE_PATTERN = '[0-9+\\s\\(\\)\\-]{9,16}';

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function Booking() {
  const [service, setService] = useState('makeup');
  const [type, setType] = useState('studio');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [waUrl, setWaUrl] = useState(WHATSAPP_URL);
  const [statusVisible, setStatusVisible] = useState(false);
  const [minDate] = useState(todayISO);
  const formRef = useRef(null);

  const svc = SERVICES[service] || SERVICES.makeup;
  const fee = type === 'callout' && AREAS[area] ? AREAS[area] : null;

  let calloutText;
  let totalText;
  if (type === 'studio') {
    calloutText = 'Walk-in at the studio · no fee';
    totalText = svc.price ? `R${svc.price}` : 'On request';
  } else if (!area) {
    calloutText = 'Choose an area';
    totalText = svc.price ? `R${svc.price} + callout` : 'On request';
  } else {
    calloutText = `${area} · R${fee}`;
    totalText = svc.price ? `R${svc.price + fee}` : 'On request';
  }
  const serviceText = svc.price ? `${svc.label} · R${svc.price}` : `${svc.label} · on request`;
  const note = svc.price
    ? 'A 50% deposit secures your slot. The final total is confirmed on WhatsApp.'
    : `Bridal makeup is quoted on request${fee ? `, plus the R${fee} callout fee` : ''}. A 50% deposit secures your slot.`;

  const changeType = (value) => {
    setType(value);
    if (value !== 'callout') {
      setArea('');
      setAddress('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || !form.checkValidity()) {
      form?.reportValidity();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const dateValue = String(data.get('date') || '');
    const time = String(data.get('time') || '');
    const notes = String(data.get('notes') || '').trim();
    const parts = dateValue.split('-').map(Number);
    const dateText = new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('en-ZA', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const serviceLine = svc.price ? `${svc.label} (R${svc.price})` : `${svc.label} (price on request)`;
    const typeLine = type === 'studio'
      ? 'Walk-in at the studio, Amersfoort eZamokuhle (no callout fee)'
      : `Callout in ${area} (R${fee} callout fee)`;
    let totalLine;
    if (svc.price) totalLine = `R${svc.price + (fee || 0)}`;
    else totalLine = `On request${fee ? ` (plus R${fee} callout fee)` : ''}`;

    const lines = [
      'Hi Nons Beauty, I would like to book an appointment.',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${serviceLine}`,
      `Appointment: ${typeLine}`
    ];
    if (type === 'callout') lines.push(`Callout address: ${address.trim()}`);
    lines.push(`Preferred date: ${dateText}`, `Preferred time: ${time}`, `Estimated total: ${totalLine}`);
    if (notes) lines.push('', `Notes: ${notes}`);
    lines.push('', 'Is this time available? I understand a 50% non-refundable deposit secures the booking.');

    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWaUrl(url);
    setStatusVisible(true);
    window.open(url, '_blank', 'noopener');
  };

  return (
    <section className="booking" id="book" aria-labelledby="booking-title">
      <div className="container">
        <div className="booking-grid">
          <div className="booking-copy reveal">
            <h2 className="section-title" id="booking-title">Let's get you<br /><em>booked in.</em></h2>
            <p className="booking-lede">Fill in the request and WhatsApp opens with your details ready to send. I'll reply there to confirm the time.</p>

            <ol className="booking-steps" aria-label="How booking works">
              <li><span aria-hidden="true">01</span><p>Send your service, date and area.</p></li>
              <li><span aria-hidden="true">02</span><p>I confirm the time on WhatsApp.</p></li>
              <li><span aria-hidden="true">03</span><p>Pay the 50% deposit to secure your slot.</p></li>
            </ol>

            <div className="booking-terms">
              <p><strong>50% non-refundable deposit</strong> is required to secure your appointment.</p>
              <p>Please arrive on time for your slot.</p>
            </div>

            <div className="booking-contact" aria-label="Contact Nons Beauty">
              <a href="tel:+27842931263">Call 084 293 1263</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
              <a href="https://www.instagram.com/nons_beauty/" target="_blank" rel="noopener">@nons_beauty</a>
            </div>
          </div>

          <form
            className="booking-form reveal"
            id="bookingForm"
            ref={formRef}
            style={{ '--delay': '120ms' }}
            aria-labelledby="form-title"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="form-head">
              <h3 id="form-title">Booking request</h3>
              <p>Opens in WhatsApp</p>
            </div>

            <fieldset className="field field-block">
              <legend>Choose a service</legend>
              <div className="choice-grid">
                <label className="choice">
                  <input type="radio" name="service" value="makeup" checked={service === 'makeup'} onChange={() => setService('makeup')} />
                  <span className="choice-name">Makeup</span>
                  <span className="choice-price">R350</span>
                </label>
                <label className="choice">
                  <input type="radio" name="service" value="lashes" checked={service === 'lashes'} onChange={() => setService('lashes')} />
                  <span className="choice-name">Lash application only</span>
                  <span className="choice-price">R50</span>
                </label>
                <label className="choice">
                  <input type="radio" name="service" value="bridal" checked={service === 'bridal'} onChange={() => setService('bridal')} />
                  <span className="choice-name">Bridal makeup</span>
                  <span className="choice-price choice-price--text">On request</span>
                </label>
              </div>
            </fieldset>

            <fieldset className="field field-block">
              <legend>Walk-in or callout?</legend>
              <div className="choice-grid choice-grid--two">
                <label className="choice choice--type">
                  <input type="radio" name="type" value="studio" checked={type === 'studio'} onChange={() => changeType('studio')} />
                  <span className="choice-dot" aria-hidden="true" />
                  <span className="choice-copy">
                    <span className="choice-name">Walk-in at the studio</span>
                    <span className="choice-meta">Amersfoort, eZamokuhle · no callout fee</span>
                  </span>
                </label>
                <label className="choice choice--type">
                  <input type="radio" name="type" value="callout" checked={type === 'callout'} onChange={() => changeType('callout')} />
                  <span className="choice-dot" aria-hidden="true" />
                  <span className="choice-copy">
                    <span className="choice-name">Callout</span>
                    <span className="choice-meta">Amersfoort, Daggakraal or Volkrust</span>
                  </span>
                </label>
              </div>
            </fieldset>

            <div className="callout-fields" id="calloutFields" hidden={type !== 'callout'}>
              <p className="field-note" id="calloutNote">Callouts are only available in Amersfoort, Daggakraal and Volkrust. Choose your area and add an address or landmark.</p>
              <div className="field">
                <label htmlFor="calloutArea">Callout area</label>
                <select
                  id="calloutArea"
                  name="area"
                  value={area}
                  disabled={type !== 'callout'}
                  required={type === 'callout'}
                  aria-describedby="calloutNote"
                  onChange={(e) => setArea(e.target.value)}
                >
                  <option value="" disabled>Choose an area</option>
                  <option value="Amersfoort">Amersfoort · R100</option>
                  <option value="Daggakraal">Daggakraal · R150</option>
                  <option value="Volkrust">Volkrust · R200</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="calloutAddress">Address or nearest landmark</label>
                <input
                  type="text"
                  id="calloutAddress"
                  name="address"
                  value={address}
                  placeholder="Street or landmark"
                  autoComplete="street-address"
                  disabled={type !== 'callout'}
                  required={type === 'callout'}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="clientName">Full name</label>
                <input type="text" id="clientName" name="name" placeholder="Your name" autoComplete="name" minLength={2} required />
              </div>
              <div className="field">
                <label htmlFor="clientPhone">WhatsApp number</label>
                <input type="tel" id="clientPhone" name="phone" placeholder="084 000 0000" autoComplete="tel" inputMode="tel" pattern={PHONE_PATTERN} title="Enter a valid phone number, for example 084 293 1263." required />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="bookingDate">Preferred date</label>
                <input type="date" id="bookingDate" name="date" min={minDate} required />
              </div>
              <div className="field">
                <label htmlFor="bookingTime">Preferred time</label>
                <input type="time" id="bookingTime" name="time" required />
              </div>
            </div>

            <div className="field field-block">
              <label htmlFor="bookingNotes">Notes <span aria-hidden="true">(optional)</span></label>
              <textarea id="bookingNotes" name="notes" rows="3" maxLength={500} placeholder="Occasion, inspiration or anything I should know" />
            </div>

            <div className="estimate" aria-live="polite">
              <div className="estimate-row"><span>Service</span><strong id="sumService">{serviceText}</strong></div>
              <div className="estimate-row"><span>Callout</span><strong id="sumCallout">{calloutText}</strong></div>
              <div className="estimate-row estimate-total"><span>Estimated total</span><strong id="sumTotal">{totalText}</strong></div>
              <p className="estimate-note" id="sumNote">{note}</p>
            </div>

            <button className="btn btn--wide" type="submit">
              Send request on WhatsApp <ArrowUpRight />
            </button>
            <p className="estimate-note form-fineprint">You can review the message in WhatsApp before sending it. Your booking is confirmed once Nons Beauty replies and the deposit is paid.</p>
            <div className="form-status" id="formStatus" role="status" hidden={!statusVisible}>
              WhatsApp is opening in a new tab with your request. Review it and press send. If it did not open,{' '}
              <a id="waRetry" href={waUrl} target="_blank" rel="noopener">open WhatsApp here</a>.
            </div>
            <noscript><p className="form-noscript">JavaScript is needed to prepare the WhatsApp message. Call or WhatsApp 084 293 1263 to book instead.</p></noscript>
          </form>
        </div>
      </div>
    </section>
  );
}
