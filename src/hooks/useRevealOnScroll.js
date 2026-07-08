import { useEffect } from 'react';

/**
 * Watches every element with the `.reveal` class and adds `.is-visible`
 * once it enters the viewport. Runs once, globally, from App — so each
 * section component just needs to add className="reveal" to opt in.
 */
export default function useRevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    // Re-scan on every render tick via a small delay so dynamically
    // mounted sections are picked up too.
    const scan = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
    };
    scan();

    // Watch for DOM changes (route-free SPA, but sections may lazy mount)
    const mutationObserver = new MutationObserver(scan);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
