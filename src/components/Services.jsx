export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <h2 className="section-title" id="services-title">Done up,<br /><em>priced clearly.</em></h2>
          </div>
          <p className="section-lede">A full face, lashes on their own, or bridal makeup quoted for your day. Walk-in appointments are at the studio in Amersfoort, eZamokuhle.</p>
        </div>

        <div className="services-grid">
          <div className="service-list">
            <article className="service-row reveal">
              <span className="service-index" aria-hidden="true">01</span>
              <div className="service-info">
                <h3>Makeup</h3>
                <p>Full face makeup for your event, shoot or night out.</p>
              </div>
              <p className="service-price">R350</p>
            </article>
            <article className="service-row reveal" style={{ '--delay': '90ms' }}>
              <span className="service-index" aria-hidden="true">02</span>
              <div className="service-info">
                <h3>Lash application only</h3>
                <p>Lashes applied on their own, with no makeup.</p>
              </div>
              <p className="service-price">R50</p>
            </article>
            <article className="service-row reveal" style={{ '--delay': '180ms' }}>
              <span className="service-index" aria-hidden="true">03</span>
              <div className="service-info">
                <h3>Bridal makeup</h3>
                <p>Priced separately for your wedding day. Send your date and details for a quote.</p>
              </div>
              <p className="service-price service-price--text">On request</p>
            </article>
          </div>

          <aside className="callout-card reveal" id="callouts" style={{ '--delay': '120ms' }} aria-labelledby="callout-title">
            <h3 id="callout-title">I can come to <em>you.</em></h3>
            <p className="callout-note">Callouts are only available in Amersfoort, Daggakraal and Volkrust. Outside these areas, please book a walk-in at the studio.</p>
            <ul className="callout-list" aria-label="Callout fees">
              <li><span>Amersfoort</span><span>R100</span></li>
              <li><span>Daggakraal</span><span>R150</span></li>
              <li><span>Volkrust</span><span>R200</span></li>
            </ul>
            <div className="callout-studio">
              <div><span>Walk-in at the studio</span><small>Amersfoort, eZamokuhle</small></div>
              <strong>No callout fee</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
