// HIDDEN DRAFT (Dec 2, 2026): route is live for Brian's review only.
// No inbound links, no sitemap entry, and a noindex tag keep it undiscoverable
// until he approves launch.
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import SEOHeading from '../components/SEOHeading';
import InquiryFooter from '../components/InquiryFooter';

const HERO_IMG = '/images/dj-bmills-boom-standard-hotel-nyc-full-hero.jpg';
const HERO_IMG_MOBILE = '/images/dj-bmills-boom-standard-hotel-nyc-mobile.jpg';

const plannerSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://djbmills.com/corporate-event-music#service',
  name: 'Corporate Event Music in New York City',
  url: 'https://djbmills.com/corporate-event-music',
  description:
    'B.MILLS provides corporate event music in New York City: curated DJ sets and music direction for company parties, galas, product launches, and brand events, built around each client brand and the arc of the night.',
  provider: {
    '@id': 'https://djbmills.com/#identity',
  },
  serviceType: 'Corporate Event Music and Music Direction',
  areaServed: {
    '@type': 'City',
    name: 'New York City',
  },
};

function PlannerSection({ number, label, title, children }) {
  return (
    <section className="w-full py-20 md:py-28 px-6 md:px-12 border-b border-border bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground shrink-0">
            {number}
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="flex-1 h-px bg-border origin-left min-w-[40px]"
          />
          <span className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground shrink-0 whitespace-nowrap">
            {label}
          </span>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
            className="font-heading text-4xl md:text-5xl font-light text-foreground mb-10 leading-tight"
          >
            {title}
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          className="font-body text-base text-muted-foreground leading-relaxed max-w-3xl space-y-5"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

const rooms = [
  'Boom at The Standard, High Line',
  'Lincoln Center',
  'The Plaza Hotel',
  "Guastavino's",
  'Gotham Hall',
  'Eataly Rooftop',
  'Pioneer Works, Brooklyn',
];

export default function CorporateEventMusic() {
  useEffect(() => {
    let el = document.querySelector('meta[name="robots"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', 'robots');
      document.head.appendChild(el);
    }
    el.setAttribute('content', 'noindex, nofollow');
    return () => {
      el.remove();
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-background overflow-x-hidden">
      <SEOHeading
        title="Corporate Event Music in New York City | B.MILLS"
        description="B.MILLS is a New York City corporate event DJ and music director for company parties, galas, product launches, and brand events. Music directed to each client's brand, with transparent pricing, full production coordination, and a response within 24 hours."
        keywords="corporate event music NYC, corporate event music New York City, corporate event DJ NYC, music director corporate events, company party music New York, gala music direction NYC, product launch music NYC, B.MILLS"
        url="https://djbmills.com/corporate-event-music"
        schema={plannerSchema}
      />

      {/* Hero */}
      <section className="relative w-full pt-16 md:pt-20 pb-14 md:pb-16 px-6 md:px-12 border-b border-border bg-[#f0eeeb] overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-body text-sm md:text-[15px] lg:text-base leading-relaxed uppercase tracking-[0.12em] text-muted-foreground mb-8"
          >
            Corporate Event Music, Directed
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="font-heading text-5xl md:text-7xl font-light text-foreground leading-tight"
            >
              Corporate Event Music in New York City
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="font-body text-base text-muted-foreground leading-relaxed max-w-3xl mt-10"
          >
            B.MILLS provides corporate event music in New York City: curated DJ
            sets and music direction for company parties, galas, product
            launches, and brand events. Planners book a named artist, not a
            roster, and the music is built around each client's brand and the
            arc of the night, from guest arrivals through the final song.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 1.2 }}
            className="relative w-full mt-12 overflow-hidden bg-black/5 aspect-[4/5] md:aspect-[2/1]"
          >
            <img
              src={HERO_IMG}
              alt="B.MILLS providing music direction for a brand event at Boom at The Standard, High Line"
              className="hidden md:block w-full h-full object-cover object-[center_65%]"
            />
            <img
              src={HERO_IMG_MOBILE}
              alt="B.MILLS providing music direction for a brand event at Boom at The Standard, High Line"
              className="md:hidden w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.26)_0%,rgba(0,0,0,.035)_24%,rgba(0,0,0,0)_64%)]" />
            <p className="absolute left-5 bottom-5 md:left-8 md:bottom-7 font-body text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-white/65">
              Boom at The Standard, High Line
            </p>
          </motion.div>
        </div>
      </section>

      <PlannerSection
        number="01"
        label="The Evening"
        title="How a Corporate Night Runs"
      >
        <p>
          A corporate event is four events in one room. Arrivals need energy
          that says the night has started without competing with the first
          conversations. Networking and cocktails need music present enough to
          lift the room and low enough to talk over. Dinner and the program
          need discipline: walk in cues, award stingers, and silence where the
          speakers need it. The celebration needs a DJ who has been reading the
          room all night and knows exactly which record opens the floor.
          B.MILLS programs each phase deliberately, in coordination with the
          planner and the run of show, so the transitions feel like one
          continuous evening rather than four separate playlists.
        </p>
      </PlannerSection>

      <PlannerSection
        number="02"
        label="The Brand"
        title="Music Directed to Your Brand"
      >
        <p>
          Every engagement starts with the client's audio identity. Before a
          single track is chosen, B.MILLS studies the brand: its audience, its
          references, the records that sound like the company and the ones that
          would never play in its rooms. From there he builds a sonic palette
          for the night, the genres, eras, and textures that fit, and the arc
          that carries them. On the night, that palette is played live and read
          against the room, which is where fifteen years of music knowledge
          earns its keep: the right record is the one that fits the brand and
          the moment at the same time. This is the difference between a DJ who
          takes requests and a music director who arrives with a point of view
          about your brand.
        </p>
      </PlannerSection>

      <PlannerSection
        number="03"
        label="Pricing"
        title="What Corporate Event Music Costs in New York"
      >
        <p>
          Honest ranges first. Across New York, established corporate event DJs
          charge between $1,500 and $5,000 per event, and premium music
          direction runs $5,000 and above; the low averages quoted by
          marketplaces describe commodity bookings, not this market. B.MILLS
          prices corporate sets at $1,000 an hour, and most company events run
          four to five hours. What moves a quote: the number of hours, whether
          the venue supplies sound or a full production is brought in, load in
          complexity, and an afterparty extension after the main event. Every
          quote is itemized before the agreement, and the date is locked with a
          signed agreement and a 50 percent reservation fee.
        </p>
      </PlannerSection>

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
            Planning a corporate event in New York
          </p>
          <p className="font-heading text-2xl md:text-3xl font-light text-foreground leading-relaxed mb-8">
            Send the date, the venue, and the shape of the event.
          </p>
          <a
            href="#inquiry"
            className="font-body text-[11px] tracking-[0.25em] uppercase text-foreground border-b border-foreground/30 hover:border-foreground transition-colors pb-1"
          >
            Check Availability
          </a>
        </motion.div>
      </section>

      <PlannerSection
        number="04"
        label="Launches"
        title="Product Launches and Brand Activations"
      >
        <p>
          A product launch asks a specific question: who can make a room sound
          like a brand on the night it introduces itself? For launches and
          activations, the music is part of the staging. B.MILLS has provided
          music direction for brand debuts and experiential events including
          the United States launch of Sammontana Gelati All'Italiana at Eataly
          Rooftop and the 1800 Tequila artist bottle launch at Pioneer Works
          in Brooklyn, building sets that match the brand's heritage and the
          audience in the room, and shift register as the evening moves from
          presentation to celebration.
        </p>
      </PlannerSection>

      <PlannerSection
        number="05"
        label="Venues"
        title="What Your Venue Will Ask For"
      >
        <p>
          New York venues ask for the same things every time, and they are
          handled before they become the planner's problem. B.MILLS carries
          comprehensive multi million dollar commercial liability insurance and
          provides certificates of insurance in the venue's required format,
          coordinates load in and sound limits directly with the venue and
          production teams, and works regularly in rooms with strict
          requirements, including The Standard, The Plaza Hotel, Lincoln
          Center, and Guastavino's.
        </p>
      </PlannerSection>

      <PlannerSection
        number="06"
        label="Booking"
        title="How Booking Works"
      >
        <p>
          Send the date, the venue, and the shape of the event. You will have a
          response within 24 hours. If the date is open, the agreement and the
          reservation fee lock it, and planning begins: a call on the audience
          and the brand, the run of show, and the music arc. On the night, one
          person is accountable for the sound of the room from the first guest
          to the last song, and that person is the one you booked.
        </p>
      </PlannerSection>

      {/* The Rooms */}
      <section className="w-full py-16 md:py-20 px-6 md:px-12 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-10">
            The Rooms
          </p>
          <div className="grid md:grid-cols-2 gap-x-14">
            {rooms.map((room) => (
              <p
                key={room}
                className="font-body text-sm tracking-[0.2em] uppercase text-foreground/70 border-t border-border py-4"
              >
                {room}
              </p>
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
            , and private clients across New York City, the Hamptons,
            Westchester,{' '}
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
