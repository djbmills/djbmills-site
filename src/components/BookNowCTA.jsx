export default function BookNowCTA({ placement = 'post_marquee', variant = 'default' }) {
  const handleClick = () => {
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'book_now_click', {
          placement,
        });
      }
    } catch (err) {}
  };

  const sectionClasses = {
    default: 'w-full py-10 md:py-14 px-6 bg-background flex justify-center',
    lift: 'w-full pt-2 pb-10 md:pt-4 md:pb-14 px-6 bg-background flex justify-center',
    framed:
      'w-full py-10 md:py-14 px-6 bg-background flex justify-center border-b border-border',
    dark: 'w-full py-10 md:py-14 px-6 bg-[#0d0d0d] flex justify-center',
  };

  const linkClass =
    variant === 'dark'
      ? 'font-body text-xs md:text-sm tracking-[0.35em] uppercase text-background border border-background/40 pl-[calc(3rem+0.35em)] pr-12 py-4 hover:bg-background hover:text-foreground transition-colors duration-300'
      : 'font-body text-xs md:text-sm tracking-[0.35em] uppercase text-foreground border border-foreground/40 pl-[calc(3rem+0.35em)] pr-12 py-4 hover:bg-foreground hover:text-background transition-colors duration-300';

  return (
    <section className={sectionClasses[variant] || sectionClasses.default}>
      <a href="#inquiry" onClick={handleClick} className={linkClass}>
        Book Now
      </a>
    </section>
  );
}
