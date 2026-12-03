import { motion } from 'framer-motion';
import CorporateHero from '../components/CorporateHero';
import SEOHeading from '../components/SEOHeading';
import InquiryFooter from '../components/InquiryFooter';
import BookNowCTA from '../components/BookNowCTA';

const selectedEvents = [
  {
    title: "Sammontana Gelati All’Italiana U.S. Launch",
    meta: "Brand Launch | Eataly Rooftop, New York City",
    body: "For the U.S. debut of Sammontana Gelati All’Italiana, B.MILLS was brought in on the recommendation of Kering Eyewear, a returning client. An atmospheric arrival lounge at Eataly Rooftop, opening into a European house set as the night built.",
  },
];

const trustedFor = [
  "Brand activations, launches & pop-up experiences",
  "Corporate galas, summits & brand gatherings",
  "Cocktail receptions & high-profile afterparties",
  "Tech, finance & corporate headquarters",
  "Fashion, art & cultural gallery spaces",
  "Exclusive private client spaces & regional functions"
];

const brandLogos = [
  'oracle', 'tumi', 'celine', 'sohohouse', 'equinox', 'polymarket', 'goldmansachs',
  'disney', 'lvmh', 'gucci', 'jpmorgan', 'nbcuniversal',
  'mlb', 'fanatics', 'citi', 'google'
];

const corporateEventsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://djbmills.com/corporate-events#service',
  name: 'New York City Corporate Event DJ and Music Direction',
  url: 'https://djbmills.com/corporate-events',
  description:
    'B.MILLS provides corporate event DJ services, music direction, and tailored sound curation for brand events, galas, product launches, networking events, and private client spaces in New York City.',
  provider: {
    '@id': 'https://djbmills.com/#identity',
  },
  serviceType: 'Corporate Event DJ and Music Direction',
  areaServed: {
    '@type': 'City',
    name: 'New York City',
  },
};

export default function CorporateEvents() {
  return (
    <div className="w-full min-h-screen bg-background overflow-x-hidden">
      <SEOHeading
        title="Corporate Event DJ in NYC for Brand and Company Events | B.MILLS"
        description="B.MILLS is a New York City corporate event DJ trusted by Google, LVMH, Gucci, and The Standard for company parties, brand events, and end of year parties. Tasteful, curated sets, full production coordination, and a response within 24 hours."
        keywords="New York City corporate event DJ, NYC corporate DJ, corporate event music direction NYC, corporate gala DJ New York, product launch DJ NYC, networking event DJ NYC, corporate party DJ Manhattan, luxury corporate event DJ NYC, B.MILLS DJ"
        url="https://djbmills.com/corporate-events"
        schema={corporateEventsSchema}
      />

      <h1 className="sr-only">
        New York City Corporate Event DJ and Music Direction
      </h1>

      {/* Hero */}
      <div className="w-full">
        <CorporateHero />
      </div>

      {/* Brand Marquee Section */}
      <section className="w-full pt-20 pb-16 border-b border-border bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-10 relative z-10">
          <p className="font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground text-center">
            Trusted By
          </p>
        </div>

        <div className="relative py-8 overflow-hidden w-full">
          <div className="marquee-track">
            {[1, 2].map((i) => (
              <div key={i} className="marquee-row">
                {brandLogos.map((brand) => (
                  <div key={`${brand}-${i}`} className="logo-slot">
                    <img
                      src={`/images/logos/${brand}.svg`}
                      alt={`${brand} corporate logo`}
                      className="logo-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes marqueeScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: marqueeScroll 55s linear infinite;
            will-change: transform;
          }
          .marquee-row { display: flex; align-items: center; flex-shrink: 0; }
          .logo-slot { width: 220px; height: 76px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; padding: 0 26px; }
          .logo-img { width: 100%; height: 100%; object-fit: contain; filter: grayscale(1); opacity: 0.48; transition: opacity 500ms ease, filter 500ms ease; }
          .logo-img:hover { opacity: 0.9; filter: grayscale(0); }
          @media (min-width: 768px) { .logo-slot { width: 255px; height: 84px; padding: 0 34px; } }
        `}</style>
      </section>

      <BookNowCTA placement="corporate_marquee" variant="framed" />

      {/* Section 01: The Philosophy */}
      <section className="w-full py-20 md:py-32 px-6 md:px-12 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground shrink-0">01</span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              className="flex-1 h-px bg-border origin-left min-w-[40px]"
            />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground shrink-0 whitespace-nowrap">
              The Philosophy
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="font-heading text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed max-w-4xl"
            >
              Corporate landscapes and private events command an intentional approach to sound. B.MILLS delivers distinct music direction tailored to the environment, maintaining a clean presence on the microphone only when needed.
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 }}
            className="font-body text-sm text-muted-foreground mt-8 max-w-xl leading-relaxed"
          >
            Balancing sophisticated networking environments with a seamless transition into the evening.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.6 }}
            className="mt-12"
          >
            <div className="w-full">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="group relative overflow-hidden bg-black/5 aspect-[4/5]">
                  <img
                    src="/images/corporate/goldman-robinhood/new-york-city-pac-nyc-goldman-sachs-robinhood-corporate-event-dj-bmills.jpg"
                    alt="B.MILLS performing at regional event"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>

                <div className="group relative overflow-hidden bg-black/5 aspect-[4/5]">
                  <img
                    src="/images/corporate/goldman-robinhood/new-york-city-pac-nyc-goldman-sachs-robinhood-dj-booth-dj-bmills.jpg"
                    alt="B.MILLS audio setup"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>

                <div className="group relative overflow-hidden bg-black/5 aspect-[4/5]">
                  <img
                    src="/images/corporate/goldman-robinhood/new-york-city-pac-nyc-metropolis-corporate-event-interior-dj-bmills.jpg"
                    alt="Venue architecture and interior layout"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>

                <div className="group relative overflow-hidden bg-black/5 aspect-[4/5]">
                  <img
                    src="/images/corporate/goldman-robinhood/new-york-city-pac-nyc-goldman-sachs-robinhood-event-signage-dj-bmills.jpg"
                    alt="Event branding setup"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
              </div>

              <p className="font-body text-[10px] md:text-xs text-muted-foreground mt-4 tracking-[0.25em] uppercase text-center">
                GOLDMAN SACHS / ROBINHOOD SUMMIT ARCHIVE
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 02: Brand Alignment */}
      <section className="w-full py-20 md:py-32 px-6 md:px-12 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground shrink-0">02</span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              className="flex-1 h-px bg-border origin-left min-w-[40px]"
            />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground shrink-0 whitespace-nowrap">
              Brand Alignment
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="font-heading text-5xl md:text-6xl font-light text-foreground mb-10 leading-tight"
            >
              Audio Identity
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 }}
            className="max-w-2xl"
          >
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Premium events bring different groups together, from executive teams to clients and guests. The music needs to connect the entire room naturally while respecting the atmosphere of the venue.
            </p>

            <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
              B.MILLS reads the energy based directly on the room layout, guest flow, and lighting. The curation is deep, soulful, and current, built completely from scratch without falling back on standard tracklists.
            </p>

            <p className="mt-8">
              <a
                href="/services"
                className="font-body text-[11px] tracking-[0.25em] uppercase text-foreground border-b border-foreground/30 hover:border-foreground transition-colors pb-1"
              >
                See All Services
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
            className="mt-14"
          >
            <img
              src="/images/nyc-hall-des-lumieres-grand-opening-dj-booth-bmills.jpg"
              alt="B.MILLS performative sound design setup at luxury brand launch party in downtown New York City"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
            <p className="font-body text-[10px] md:text-xs text-muted-foreground mt-4 tracking-[0.25em] uppercase text-center">
              GRAND OPENING EVENT | DOWNTOWN NEW YORK CITY
            </p>
          </motion.div>
        </div>
      </section>

      {/* Inquiry Band, dark, after Audio Identity */}
      <section className="w-full py-16 md:py-20 px-6 border-b border-border bg-[#0d0d0d]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-6xl mx-auto text-center"
        >
          <p className="font-heading text-2xl md:text-3xl font-light text-white leading-relaxed">
            The music is not an afterthought here.
          </p>
          <p className="font-body text-sm text-white/50 leading-relaxed mt-5 mb-8">
            End of year parties and brand events in New York City. December is nearly spoken for.
          </p>
          <a
            href="#inquiry"
            className="font-body text-[11px] tracking-[0.25em] uppercase text-white border-b border-white/30 hover:border-white transition-colors pb-1"
          >
            Check Availability
          </a>
        </motion.div>
      </section>

      {/* Section 03: Selected Event Experience */}
      <section className="w-full py-20 md:py-32 px-6 md:px-12 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10 overflow-hidden">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground shrink-0">03</span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              className="flex-1 h-px bg-border origin-left"
            />
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground shrink-0"
            >
              Featured Work
            </motion.span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="font-heading text-5xl md:text-6xl font-light text-foreground mb-10 leading-tight"
            >
              Selected Event Experience
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 }}
            className="font-body text-base text-muted-foreground leading-relaxed max-w-3xl"
          >
            B.MILLS is booked by brands, planners, and hosts who look for intentional music curation. The following portfolio projects showcase custom event production across New York City and premier destination spaces.
          </motion.p>

          {/* Columbia Business School Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 }}
            className="mt-16 border-t border-border pt-10"
          >
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14 items-start">
              <div>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-5">
                  Fall Gala
                </p>

                <h3 className="font-heading text-3xl md:text-5xl font-light text-foreground leading-tight">
                  Columbia Business School
                </h3>

                <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  Gotham Hall, New York City
                </p>
              </div>

              <div>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  Columbia Business School's fall gala, The Masquerade Ball, filled Gotham Hall on a Saturday night in November. Black tie, masks, and about 1,300 guests in one of the great rooms in the city, a former bank hall with a stained glass dome overhead.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  The music direction was a moody night, built for the masquerade theme. The DJ set was planned in five parts that followed the room across the five hours, opening with opera and strings while the room filled, then building slowly through the early part of the night. At 10:30 came the turn. The Phantom of the Opera overture played clean and unmixed, and at that same moment a dramatic lighting change, planned with the set, shifted the mood of the whole room. That was the moment the ball tipped from reception to party.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  The build was carried by moody records, Tame Impala and Dua Lipa's Illusion and Houdini among them, while The Weeknd's tracks ran through the whole night. By the peak hours the tempo was up and stayed up, party records matched to the dark theme, moving in and out of house. The crowd was locked in on every record, and they stayed that way all the way through the last one. The close was Florence and the Machine, You've Got the Love, into Con te partirò as the final song of the night.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  B.MILLS played from the mezzanine booth overlooking the floor, reading the room from above it all night. Columbia Business School has already invited B.MILLS back to play its spring gala.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <img
                src="/images/corporate/columbia-business-school-masquerade-ball/columbia-business-school-masquerade-ball-dj-booth-point-of-view-dj-bmills.jpg"
                alt="The view from the mezzanine DJ booth over the Masquerade Ball at Gotham Hall"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-14">
              <div className="group relative overflow-hidden">
                <img
                  src="/images/corporate/columbia-business-school-masquerade-ball/columbia-business-school-masquerade-ball-masquerade-ball-screen-dj-bmills.jpg"
                  alt="Guests dancing in front of the Masquerade Ball screen at Gotham Hall"
                  className="w-full h-full object-cover aspect-[2/3]"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 z-10 pointer-events-none opacity-0 group-hover:opacity-80 transition-opacity duration-300">
                  <p className="font-body text-[10px] md:text-[11px] font-light tracking-[0.08em] uppercase text-white">
                    Photo by{' '}
                    <a
                      href="https://instagram.com/ohmyjoyy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 pointer-events-auto"
                    >
                      ohmyjoyy
                    </a>
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden">
                <img
                  src="/images/corporate/columbia-business-school-masquerade-ball/columbia-business-school-masquerade-ball-mask-detail-dj-bmills.jpg"
                  alt="A masquerade mask on a table at the Columbia Business School Fall Gala"
                  className="w-full h-full object-cover aspect-[2/3]"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 z-10 pointer-events-none opacity-0 group-hover:opacity-80 transition-opacity duration-300">
                  <p className="font-body text-[10px] md:text-[11px] font-light tracking-[0.08em] uppercase text-white">
                    Photo by{' '}
                    <a
                      href="https://instagram.com/ohmyjoyy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 pointer-events-auto"
                    >
                      ohmyjoyy
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14 pt-10 border-t border-border">
              <div className="group relative overflow-hidden">
                <img
                  src="/images/corporate/columbia-business-school-masquerade-ball/columbia-business-school-masquerade-ball-gotham-hall-dance-floor-dj-bmills.jpg"
                  alt="The dance floor at the Masquerade Ball with the CBS sign lit behind the crowd"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 z-10 pointer-events-none opacity-0 group-hover:opacity-80 transition-opacity duration-300">
                  <p className="font-body text-[10px] md:text-[11px] font-light tracking-[0.08em] uppercase text-white">
                    Photo by{' '}
                    <a
                      href="https://instagram.com/ohmyjoyy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 pointer-events-auto"
                    >
                      ohmyjoyy
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Gagosian Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.475 }}
            className="mt-16 border-t border-border pt-10"
          >
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14 items-start">
              <div>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-5">
                  Gallery Exhibition Opening Party
                </p>

                <h3 className="font-heading text-3xl md:text-5xl font-light text-foreground leading-tight">
                  Gagosian Gallery x Avedon 100
                </h3>

                <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  Boom Boom Room, New York City
                </p>
              </div>

              <div>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  For the Avedon 100 opening party in partnership with Gagosian Gallery, B.MILLS mixed the soundtrack for the top floor of The Standard.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  Playing for an international crowd of artists, designers, and curators, the sound needed to feel effortless while driving the energy of the room. The music allowed for natural conversation early on before expanding into a late night dance floor.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  The event coverage was later featured across major fashion and lifestyle platforms, including Vogue and Vanity Fair.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <img
                src="/images/corporate/gagosian-avedon-100/gagosian-avedon-100-boom-boom-room-crowd.jpg"
                alt="Event atmosphere at the opening party"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mt-14">
              <img
                src="/images/corporate/gagosian-avedon-100/bmills-dj-gagosian-avedon-100-boom-boom-room.jpg"
                alt="B.MILLS on the decks at the event"
                className="w-full h-full object-cover"
                loading="lazy"
              />

              <img
                src="/images/corporate/gagosian-avedon-100/gagosian-avedon-100-boom-boom-room-bar-crowd.jpg"
                alt="Guests at the gallery gathering"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Boys & Girls Club of Greenwich Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
            className="mt-16 border-t border-border pt-10"
          >
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14 items-start">
              <div>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-5">
                  Annual Benefit
                </p>

                <h3 className="font-heading text-3xl md:text-5xl font-light text-foreground leading-tight">
                  Boys & Girls Club of Greenwich
                </h3>

                <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  Rebecca S. Breed Clubhouse | Greenwich, Connecticut
                </p>
              </div>

              <div>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  The Boys & Girls Club of Greenwich annual benefit. A black tie night with a 007 theme at the Rebecca S. Breed Clubhouse. Formal crowd, live auction, paddles in the air, and a dance floor that kept moving.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  Cocktail hour to the paddle raise to late night. The music followed the room all the way there.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <img
                src="/images/corporate/boys-girls-club-greenwich/b-mills-dj-boys-and-girls-club-greenwich-2026-benefit-red-room.jpg"
                alt="Red lit gala room at the Boys & Girls Club of Greenwich annual benefit"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-14">
              <img
                src="/images/corporate/boys-girls-club-greenwich/b-mills-dj-boys-and-girls-club-greenwich-2026-benefit-portrait.jpg"
                alt="B.MILLS in a suit and tie at the Boys & Girls Club of Greenwich annual benefit"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
              <img
                src="/images/corporate/boys-girls-club-greenwich/b-mills-dj-boys-and-girls-club-greenwich-2026-benefit-club-members.jpg"
                alt="Boys & Girls Club members on stage at the annual benefit"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
              <img
                src="/images/corporate/boys-girls-club-greenwich/b-mills-dj-boys-and-girls-club-greenwich-2026-benefit-auction-paddles.jpg"
                alt="Guests holding up auction paddles during the live auction"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
            </div>

            <div className="mt-14 pt-10 border-t border-border">
              <img
                src="/images/corporate/boys-girls-club-greenwich/b-mills-dj-boys-and-girls-club-greenwich-2026-benefit-podium.jpg"
                alt="Speaker at the Boys & Girls Club of Greenwich podium in front of the B.MILLS DJ setup"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* 1800 Tequila Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.525 }}
            className="mt-16 border-t border-border pt-10"
          >
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-start">
              <div className="order-2 lg:order-1">
                <img
                  src="/images/corporate/1800-tequila/1800-tequila-pioneer-works-crowd.png"
                  alt="Atmospheric brand reception setup"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <p className="font-body text-xs text-muted-foreground mt-4 tracking-widest uppercase">
                  1800 TEQUILA ARTIST BOTTLE LAUNCH RECEPTION
                </p>
              </div>

              <div className="order-1 lg:order-2">
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-5">
                  Brand Event & Custom Installation
                </p>

                <h3 className="font-heading text-3xl md:text-4xl font-light text-foreground leading-tight">
                  1800 Tequila x Dustin Yellin
                </h3>

                <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  Pioneer Works | Red Hook, Brooklyn
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-8">
                  To celebrate the release of the limited edition Dustin Yellin custom artist bottle, B.MILLS set the soundscape for an evening reception.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  The venue design highlighted Yellin's massive glass art installations, calling for a music selection that felt modern and texturized without overtaking the room.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  The music balanced rare soul cuts with modern textures, driving the room's energy while keeping the expansive gallery setting closely connected.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <img
                src="/images/corporate/1800-tequila/bmills-1800-tequila-dj-pioneer-works.png"
                alt="B.MILLS performing at the release party"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
              <img
                src="/images/corporate/1800-tequila/1800-tequila-essential-artists-bottles.png"
                alt="Dustin Yellin custom artist bottle collection"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
              <img
                src="/images/corporate/1800-tequila/dustin-yellin-pioneer-works-sculpture.png"
                alt="Art installation on display"
                className="w-full h-full object-cover aspect-[2/3]"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* School of American Ballet Ball Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.55 }}
            className="mt-16 border-t border-border pt-10"
          >
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14 items-start">
              <div>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-5">
                  Annual Ball
                </p>

                <h3 className="font-heading text-3xl md:text-5xl font-light text-foreground leading-tight">
                  School of American Ballet Ball
                </h3>

                <p className="font-body text-sm tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  David H. Koch Theater | Lincoln Center, New York City
                </p>
              </div>

              <div>
                <p className="font-body text-base text-muted-foreground leading-relaxed">
                  Retained for consecutive years to orchestrate the soundtrack for the historic SAB Ball at Lincoln Center, B.MILLS commanded the energy for over 450 guests, including high net worth donors and stakeholders.
                </p>

                <p className="font-body text-base text-muted-foreground leading-relaxed mt-5">
                  Following a thirteen year tenure curating for the New York City Ballet Young Patrons Circle, the night required a delicate musical arc, beginning with understated, soul infused dinner arrangements before naturally escalating into a high energy celebration.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <img
                src="/images/corporate/sab-ball/school-of-american-ballet-ball-lincoln-center-dance-floor-dj-bmills.jpg"
                alt="The promenade of the David H. Koch Theater set for the School of American Ballet Ball, with a pink dance floor and dinner tables"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>

            <div className="mt-14 pt-10 border-t border-border">
              <img
                src="/images/corporate/sab-ball/david-h-koch-theater-lincoln-center-school-of-american-ballet-ball-arrivals-dj-bmills.jpg"
                alt="Guests arriving at the David H. Koch Theater at Lincoln Center for the School of American Ballet Ball"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <p className="font-body text-xs text-muted-foreground mt-4 tracking-widest uppercase">
                Guests arriving at the David H. Koch Theater, Lincoln Center
              </p>
            </div>
          </motion.div>

          <div className="mt-16 space-y-16">
            {selectedEvents.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{
                  duration: 0.9,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 0.15 + index * 0.1,
                }}
                className="border-t border-border pt-10"
              >
                <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground leading-tight">
                  {event.title}
                </h3>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mt-4">
                  {event.meta}
                </p>
                <p className="font-body text-base text-muted-foreground leading-relaxed mt-6 max-w-4xl">
                  {event.body}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 }}
            className="mt-20 pt-10 border-t border-border"
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              The Right Rooms
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {trustedFor.map((item) => (
                <p
                  key={item}
                  className="font-body text-sm text-muted-foreground leading-relaxed"
                >
                  {item}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inquiry Band */}
      <section className="w-full py-16 md:py-20 px-6 border-b border-border bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-6xl mx-auto text-center"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Planning a corporate event
          </p>
          <p className="font-heading text-2xl md:text-3xl font-light text-foreground leading-relaxed mb-8">
            Send the date, the venue, and roughly how many guests.
          </p>
          <a
            href="#inquiry"
            className="font-body text-[11px] tracking-[0.25em] uppercase text-foreground border-b border-foreground/30 hover:border-foreground transition-colors pb-1"
          >
            Check Availability
          </a>
          <div className="mt-10">
            <a
              href="/corporate-event-music"
              className="font-body text-[11px] tracking-[0.25em] uppercase text-muted-foreground border-b border-muted-foreground/40 hover:border-foreground hover:text-foreground transition-colors pb-1"
            >
              Corporate Event Music in New York City
            </a>
          </div>
        </motion.div>
      </section>

      {/* Section 04: Full-Bleed Dark Section (Logistics & Standards with 2 Photos) */}
      <section className="w-full py-20 md:py-32 px-6 md:px-12 border-b border-border bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-white/30 shrink-0">04</span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
              className="flex-1 h-px bg-white/10 origin-left min-w-[40px]"
            />
            <span className="font-body text-xs tracking-[0.3em] uppercase text-white/30 shrink-0 whitespace-nowrap">
              Logistics &amp; Execution
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="font-heading text-5xl md:text-6xl font-light text-white mb-10 leading-tight"
            >
              Professional Standards
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.35 }}
            className="font-body text-base text-white/50 leading-relaxed max-w-2xl"
          >
            Flawless execution stretches far past the music itself. B.MILLS maintains a clean operational framework, fully covered with the comprehensive multi million dollar commercial liability insurance (COI) required by premier venues, cultural institutions, and private spaces across New York City and beyond.
          </motion.p>

          {/* TWO PHOTO GRID */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
            className="pt-12 mt-12 border-t border-white/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="overflow-hidden bg-white/5 aspect-[4/3]">
                <img
                  src="/images/corporate/new-york-city-boom-boom-room-the-standard-hotel-benefit-event-dj-bmills.jpg"
                  alt="B.MILLS mixing live audio on professional sound controller deck at corporate function"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden bg-white/5 aspect-[4/3]">
                <img
                  src="/images/corporate/new-york-city-boom-boom-room-the-standard-hotel-benefit-event-dj-bmills-2.jpg"
                  alt="B.MILLS performing at a luxury corporate benefit event inside the premium booth setup"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Words */}
      <section className="w-full py-16 md:py-24 px-6 md:px-12 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground text-center mb-12">
            In Their Words
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "B.MILLS DJ'd our Columbia Business School Fall 2026 Masquerade Gala at Gotham Hall, and he was truly incredible. He reads a room, knows when to build energy. Every transition felt intentional. People were still talking about the music days later. We'd work with him again in a heartbeat.",
                name: 'Addie',
                org: 'Columbia Business School',
              },
              {
                quote:
                  'We had such a great experience! Brian was fantastic from start to finish and really understood the energy we wanted for our event.',
                name: 'Caitlin',
                org: 'Phillip Jeffries',
              },
              {
                quote:
                  "Everyone had a blast and you're a pleasure to work with! I'm sure we'll be in touch in the new year to book you again.",
                name: 'Kate',
                org: 'NBCUniversal',
              },
            ].map((t) => (
              <figure
                key={t.name}
                className="border border-border p-8 flex flex-col"
              >
                <blockquote className="font-heading text-lg font-light leading-relaxed text-foreground">
                  "{t.quote}"
                </blockquote>
                <figcaption className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mt-6">
                  {t.name} · {t.org}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <InquiryFooter
  footerText={
    <>
      Serving luxury corporate events,{' '}
      <a
        href="/brand-activations"
        className="border-b border-transparent hover:border-current focus-visible:border-current transition-colors duration-300"
      >
        brand activations
      </a>
      , and private clients across New York City, the Hamptons, Westchester,{' '}
      <a
        href="/corporate-events-nj"
        className="border-b border-transparent hover:border-current focus-visible:border-current transition-colors duration-300"
      >
        New Jersey
      </a>
      , South Florida, and Connecticut. Available for travel worldwide.
    </>
  }
/>
    </div>
  );
}
