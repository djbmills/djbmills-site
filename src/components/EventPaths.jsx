// DEC 21: two door band added at Brian's direction after the weekly analytics
// read. Home takes the landings, the corporate page takes the conversions, so
// planners get a named path to each event page within one scroll.
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const paths = [
  {
    eyebrow: 'Corporate Events',
    body: 'Networking receptions, galas, end of the year parties, and company celebrations in rooms like Rainbow Room, Gotham Hall, and Boom Boom Room.',
    linkText: 'Corporate Event Music in NYC',
    to: '/corporate-events',
    door: 'corporate_door',
  },
  {
    eyebrow: 'Brand Activations',
    body: 'Launches, in-store sets, and client evenings for brands including Zegna, Kering, and Google.',
    linkText: 'Brand Activations',
    to: '/brand-activations',
    door: 'brand_door',
  },
];

export default function EventPaths({ placementPrefix = 'home' }) {
  const handleClick = (placement) => {
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'event_path_click', {
          placement,
        });
      }
    } catch (err) {}
  };

  return (
    <section className="bg-background px-6 md:px-12 pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {paths.map((path, i) => (
            <motion.div
              key={path.to}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="rounded-md border border-border bg-[#fffdf9] shadow-[0_18px_40px_-20px_rgba(90,75,55,0.28)] transition-shadow duration-500 hover:shadow-[0_26px_50px_-20px_rgba(90,75,55,0.35)]"
            >
              <Link
                to={path.to}
                onClick={() => handleClick(`${placementPrefix}_${path.door}`)}
                className="block h-full px-8 py-10 md:px-12 md:py-12"
              >
                <p className="font-body text-xs tracking-[0.3em] uppercase text-foreground/30 mb-5">
                  {path.eyebrow}
                </p>

                <p className="font-heading text-2xl md:text-[1.7rem] font-light leading-[1.35] text-foreground mb-7 max-w-[26rem]">
                  {path.body}
                </p>

                <span className="font-body text-xs md:text-sm tracking-[0.25em] uppercase text-foreground border-b border-foreground/40 pb-1">
                  {path.linkText}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
