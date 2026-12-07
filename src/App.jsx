import { useEffect, useState } from 'react'
import { business, directionsUrl, mapEmbedUrl, whatsappUrl } from './config/business.js'

const photos = {
  hero: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=2200&q=85',
  playstation: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80',
  xbox: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=900&q=80',
  vr: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=80',
  racing: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
  multiplayer: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
  games: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80',
  gallery1: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1000&q=80',
  gallery2: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1000&q=80',
  gallery3: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1000&q=80',
  gallery4: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80',
}

const experiences = [
  { title: 'PlayStation 5', detail: 'Console gaming, big-screen moments and the games everyone is talking about.', image: photos.playstation, tag: 'CONSOLE GAMING' },
  { title: 'Xbox Gaming', detail: 'Pick up a controller, find your game and make it a match worth remembering.', image: photos.xbox, tag: 'CONSOLE GAMING' },
  { title: 'VR Gaming', detail: 'Step into immersive virtual worlds and see gaming from a new perspective.', image: photos.vr, tag: 'IMMERSIVE PLAY' },
  { title: 'Sim Racing', detail: 'Get behind the wheel for an immersive, high-energy racing experience.', image: photos.racing, tag: 'RACING SIM' },
  { title: 'Multiplayer Gaming', detail: 'Bring your people together for shared play, friendly rivalry and great rounds.', image: photos.multiplayer, tag: 'PLAY TOGETHER' },
  { title: 'Latest Video Games', detail: 'Ask the team about recent releases and what is currently available.', image: photos.games, tag: 'GAME LIBRARY' },
]

const products = [
  ['01', 'Gaming consoles', 'Ask about console options and current availability.'],
  ['02', 'Controllers', 'Find the right controller for your setup.'],
  ['03', 'Gaming accessories', 'Explore accessories for your gaming essentials.'],
  ['04', 'Video games', 'Enquire about games and what is currently available.'],
  ['05', 'Gaming headsets', 'Ask about audio accessories for your setup.'],
  ['06', 'Gaming equipment', 'Tell us what you are looking for and we can help.'],
]

const gallery = [
  { image: photos.gallery1, label: 'Gaming lounge', size: 'gallery-wide' },
  { image: photos.gallery2, label: 'Console setup', size: '' },
  { image: photos.gallery3, label: 'VR experience', size: '' },
  { image: photos.gallery4, label: 'Racing setup', size: 'gallery-wide' },
]

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10.1a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .6 3 .7a2 2 0 0 1 1.6 1.9Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="Lalwani Gaming Solution home">
      <span className="brand-mark">L<span>G</span></span>
      <span className="brand-copy"><strong>LALWANI</strong><small>GAMING SOLUTION</small></span>
    </a>
  )
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const productMessage = (item) => `Hi, I’m enquiring about ${item} at ${business.name}. Could you please share current availability?`
  const sessionMessage = `Hi, I’d like to enquire about a gaming session at ${business.name}. Please share the details.`
  const navItems = [['Home', '#home'], ['Gaming Experience', '#experience'], ['Products', '#products'], ['Gallery', '#gallery'], ['About', '#about'], ['Contact', '#contact']]

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Brand />
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="button button-small button-glow nav-cta" href={whatsappUrl(sessionMessage)} target="_blank" rel="noreferrer">Book a session <Icon name="arrow" size={16} /></a>
          </nav>
        </div>
      </header>

      <main className="min-h-screen">
        <section className="hero" id="home">
          <img className="hero-image" src={photos.hero} alt="" fetchpriority="high" />
          <div className="hero-shade" />
          <div className="hero-grid" />
          <div className="hero-content page-width">
            <span className="hero-kicker"><span className="live-dot" /> BIKANER'S GAMING DESTINATION</span>
            <h1>LEVEL UP YOUR<br /><span>GAMING</span> EXPERIENCE.</h1>
            <p className="hero-subtitle">Your Ultimate Gaming Destination in Bikaner.</p>
            <p className="hero-copy">Console gaming, virtual reality, racing simulations and gaming accessories — bring your next game day to life.</p>
            <div className="hero-actions">
              <a className="button button-glow" href="#experience">Explore gaming <Icon name="arrow" /></a>
              <a className="button button-outline" href={whatsappUrl(sessionMessage)} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </div>
            <div className="hero-rating">
              <span className="rating-stars" aria-label="5 stars">★★★★★</span>
              <span><strong>{business.rating}/5</strong> Google rating <i /> {business.reviewCount}+ reviews</span>
              <small>As supplied business information</small>
            </div>
          </div>
          <div className="hero-side-label">PLAY BEYOND ORDINARY <span>— 28.0229° N</span></div>
          <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
          <div className="hero-corner">LGS<span> / 01</span></div>
        </section>

        <section className="ticker" aria-label="Gaming services">
          <div className="ticker-track">{[0, 1].map((repeat) => <span key={repeat}>PLAY <b>✳</b> CONNECT <b>✳</b> LEVEL UP <b>✳</b> BIKANER <b>✳</b> PLAY <b>✳</b> CONNECT <b>✳</b> LEVEL UP <b>✳</b> BIKANER <b>✳</b></span>)}</div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="page-width">
            <div className="experience-intro reveal">
              <SectionHeading eyebrow="FIND YOUR NEXT LEVEL" title={<>YOUR GAME.<br /><span>YOUR WORLD.</span></>} copy="From the precision of a racing sim to the wonder of VR, find an experience that pulls you right into the action." />
              <a className="text-link" href={whatsappUrl(sessionMessage)} target="_blank" rel="noreferrer">Ask about a session <Icon name="arrow" /></a>
            </div>
            <div className="experience-grid">
              {experiences.map((item, index) => (
                <article className={`experience-card reveal card-delay-${index % 3}`} key={item.title}>
                  <img src={item.image} alt={`${item.title} demo image`} loading="lazy" />
                  <div className="card-overlay" />
                  <span className="card-number">0{index + 1}</span>
                  <div className="experience-card-content">
                    <span className="card-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <a href={whatsappUrl(`Hi, I’d like to ask about ${item.title} at ${business.name}. Please share current availability and session details.`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${item.title} on WhatsApp`}><Icon name="arrow" /></a>
                  </div>
                </article>
              ))}
            </div>
            <p className="availability-note">Experience photos are replaceable demo imagery, not store photos. Experiences shown are based on customer mentions; please enquire to confirm current availability.</p>
          </div>
        </section>

        <section className="products section-pad" id="products">
          <div className="page-width products-layout">
            <div className="products-copy reveal">
              <SectionHeading eyebrow="THE GEAR CORNER" title={<>GEAR UP.<br /><span>GAME ON.</span></>} copy="Looking for your next setup essential? Tell us what you need and the team can help with current options." />
              <div className="service-pills">{business.services.map((service) => <span key={service}><i />{service}</span>)}</div>
              <a className="button button-glow" href={whatsappUrl('Hi, I’d like to enquire about gaming products and accessories at Lalwani Gaming Solution. Please share current availability.') } target="_blank" rel="noreferrer">Enquire on WhatsApp <Icon name="arrow" /></a>
            </div>
            <div className="product-list reveal">
              {products.map(([number, title, description]) => (
                <a className="product-row" key={title} href={whatsappUrl(productMessage(title))} target="_blank" rel="noreferrer">
                  <span className="product-index">{number}</span>
                  <span className="product-info"><strong>{title}</strong><small>{description}</small></span>
                  <span className="product-arrow"><Icon name="arrow" /></span>
                </a>
              ))}
              <p className="availability-note">Product range and availability may vary. Please enquire before visiting.</p>
            </div>
          </div>
        </section>

        <section className="why section-pad">
          <div className="page-width">
            <div className="why-heading reveal"><SectionHeading eyebrow="WHY PLAY HERE" title={<>BUILT FOR THE<br /><span>LOVE OF PLAY.</span></>} copy="A local place to discover games, share the excitement and enjoy time well spent." /></div>
            <div className="why-grid">
              <article className="why-rating reveal"><span className="why-icon">✳</span><strong>{business.rating}<small>/5</small></strong><div className="rating-stars">★★★★★</div><p>Google rating</p><small>As supplied business information</small></article>
              <article className="why-stat reveal card-delay-1"><span className="why-icon"><Icon name="spark" size={24} /></span><strong>{business.reviewCount}<small>+</small></strong><p>Google reviews</p><small>As supplied business information</small></article>
              <article className="why-feature reveal card-delay-2"><span className="why-icon">01</span><h3>Friendly, local feel</h3><p>A Bikaner gaming destination with a team ready to help you find your next game.</p></article>
              <article className="why-feature reveal"><span className="why-icon">02</span><h3>Room to play</h3><p>Console, VR and racing experiences come together under one roof. Ask about current availability.</p></article>
              <article className="why-feature reveal card-delay-1"><span className="why-icon">03</span><h3>More ways to shop</h3><p>Choose in-store shopping, kerbside pickup or delivery and get in touch to arrange the details.</p></article>
              <article className="why-feature reveal card-delay-2"><span className="why-icon">04</span><h3>Good value, good times</h3><p>Customer feedback points to an affordable gaming experience and a variety of ways to play.</p></article>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="page-width">
            <div className="gallery-head reveal"><SectionHeading eyebrow="A LOOK INTO THE GAME" title={<>THE PLAY<br /><span>ZONE.</span></>} /><p>Demo imagery shown for visual direction only.<br />Store photos coming soon.</p></div>
            <div className="gallery-grid">
              {gallery.map((item, index) => <figure className={`gallery-item ${item.size} reveal card-delay-${index % 3}`} key={item.label}><img src={item.image} alt={`${item.label} — replaceable demo image, not a store photo`} loading="lazy" /><figcaption><span>DEMO IMAGE · REPLACEABLE</span><strong>{item.label}</strong></figcaption><span className="gallery-count">0{index + 1} / 04</span></figure>)}
            </div>
          </div>
        </section>

        <section className="reviews section-pad">
          <div className="page-width reviews-layout">
            <div className="reviews-summary reveal">
              <span className="eyebrow"><span /> THE WORD OUT THERE</span>
              <h2>GOOD GAMES.<br /><span>GOOD COMPANY.</span></h2>
              <div className="review-score"><strong>{business.rating}</strong><span><b className="rating-stars">★★★★★</b><small>Google rating · {business.reviewCount} reviews</small></span></div>
              <p>Rating and review count are displayed as supplied business information. Individual customer testimonials are not shown because verified review text was not provided.</p>
              {business.googleReviewsUrl && <a className="button button-outline" href={business.googleReviewsUrl} target="_blank" rel="noreferrer">Read Google reviews <Icon name="arrow" /></a>}
            </div>
            <div className="review-themes reveal">
              <span className="eyebrow"><span /> CUSTOMER MENTIONED</span>
              <article><span>01</span><div><h3>Immersive play</h3><p>PlayStation 5, Xbox, VR gaming and sim racing are experiences mentioned by customers.</p></div><b>↗</b></article>
              <article><span>02</span><div><h3>Games for the group</h3><p>GTA 5 and other games are among the titles customers have talked about.</p></div><b>↗</b></article>
              <article><span>03</span><div><h3>Value and variety</h3><p>Customer feedback describes an affordable gaming experience and a wide variety of games.</p></div><b>↗</b></article>
              <p className="availability-note">These are summaries of supplied customer-feedback themes, not direct quotes or attributed testimonials.</p>
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="page-width about-layout">
            <div className="about-visual reveal"><img src={photos.multiplayer} alt="Gaming setup demo image" loading="lazy" /><span className="about-stamp">LOCAL<br />PLAYER<br /><b>BIKANER</b></span><span className="image-caption">DEMO IMAGE · REPLACEABLE</span></div>
            <div className="about-copy reveal">
              <SectionHeading eyebrow="MEET YOUR LOCAL GAME HUB" title={<>A LITTLE MORE<br /><span>THAN A STORE.</span></>} />
              <p><strong>{business.name}</strong> is a video game store and gaming zone at Gandhi Nagar, Bikaner. A place to explore gaming, ask about gear and enjoy time with your favourite games.</p>
              <p>Whether you are curious about console gaming, VR or sim racing, stop by or get in touch to check what is available. The details here are kept factual — no made-up stock, prices or opening times.</p>
              <a className="text-link" href="#contact">Come say hello <Icon name="arrow" /></a>
              <div className="about-hindi">{business.hindiName}<span>— BIKANER, RAJASTHAN</span></div>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="page-width">
            <div className="contact-head reveal"><SectionHeading eyebrow="FIND YOUR WAY HERE" title={<>SEE YOU<br /><span>IN BIKANER.</span></>} copy="Questions about a session, a product or what's available today? The team is just a message away." /></div>
            <div className="contact-layout">
              <div className="contact-details reveal">
                <div className="contact-card"><span className="contact-icon"><Icon name="pin" size={21} /></span><div><small>FIND THE STORE</small><p>{business.address}</p><a href={directionsUrl} target="_blank" rel="noreferrer" className="text-link">Get directions <Icon name="arrow" size={16} /></a></div></div>
                <div className="contact-card"><span className="contact-icon"><Icon name="phone" size={21} /></span><div><small>GIVE US A CALL</small><p>{business.phone}</p><a href={`tel:${business.phoneLink}`} className="text-link">Call now <Icon name="arrow" size={16} /></a></div></div>
                <div className="contact-card"><span className="contact-icon"><Icon name="clock" size={21} /></span><div><small>STORE HOURS</small><p>{business.hours}</p><small className="muted">{business.hoursNote}</small></div></div>
                <div className="contact-actions"><a className="button button-glow" href={whatsappUrl(sessionMessage)} target="_blank" rel="noreferrer">WhatsApp us <Icon name="arrow" /></a><a className="button button-outline" href={`tel:${business.phoneLink}`}>Call the store</a></div>
              </div>
              <div className="map-frame reveal"><iframe title="Map showing the address of Lalwani Gaming Solution" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-label"><span><Icon name="pin" size={16} /></span><div><strong>Lalwani Gaming Solution</strong><small>Bikaner, Rajasthan</small></div><a href={directionsUrl} target="_blank" rel="noreferrer" aria-label="Open directions in Google Maps"><Icon name="arrow" /></a></div></div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="cta-orb" />
          <div className="page-width final-cta-inner reveal"><span className="eyebrow"><span /> YOUR NEXT LEVEL STARTS HERE</span><h2>READY, PLAYER<br /><span>ONE?</span></h2><p>Drop in, ask a question or plan your next gaming session.</p><a className="button button-light" href={whatsappUrl(sessionMessage)} target="_blank" rel="noreferrer">Let’s talk gaming <Icon name="arrow" /></a></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><Brand footer /><p>Your local gaming destination<br />in Bikaner, Rajasthan.</p><span className="footer-hindi">{business.hindiName}</span></div>
          <div className="footer-links"><small>EXPLORE</small>{navItems.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
          <div className="footer-contact"><small>GET IN TOUCH</small><a href={`tel:${business.phoneLink}`}>{business.phone}</a><span>{business.address}</span><a href={whatsappUrl(`Hi, I’m contacting ${business.name}.`)} target="_blank" rel="noreferrer">WhatsApp <Icon name="arrow" size={14} /></a>{business.instagramUrl ? <a href={business.instagramUrl} target="_blank" rel="noreferrer">Instagram <Icon name="arrow" size={14} /></a> : <span className="social-note">Instagram link pending owner verification</span>}</div>
        </div>
        <div className="footer-bottom page-width"><span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span><span>Made for players, in Bikaner <i>✳</i></span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </>
  )
}

export default App
