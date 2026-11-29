import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../../data/navigation';
import { site, socialLinks } from '../../data/site';

type Props = {
  currentPath: string;
};

const EASE = [0.76, 0, 0.24, 1] as const;

export default function MobileNav({ currentPath }: Props) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) close();
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open, close]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      return;
    }

    if (wasOpen.current) {
      triggerRef.current?.focus({ preventScroll: true });
      wasOpen.current = false;
    }
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center border border-line-strong text-navy transition-colors hover:border-navy hover:bg-navy hover:text-paper lg:hidden"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
      >
        <Menu size={18} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[120] overflow-y-auto bg-navy text-paper"
            initial={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            animate={reduceMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
            exit={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduceMotion ? 0.01 : 0.62, ease: EASE }}
          >
            <div className="grid-lines-inverse pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

            <div className="relative flex min-h-full flex-col">
              <div className="flex h-[var(--header-h)] items-center justify-between border-b border-line-inverse px-[var(--gutter)]">
                <a
                  href="/"
                  onClick={close}
                  className="font-display text-[0.9rem] font-semibold tracking-[-0.02em]"
                >
                  SHIVAM JHA<sup className="ml-0.5 align-super font-mono text-[0.4rem] font-normal">®</sup>
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="inline-flex h-10 w-10 items-center justify-center border border-line-inverse-strong text-paper transition-colors hover:border-sky hover:text-sky"
                  aria-label="Close navigation menu"
                >
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center px-[var(--gutter)] py-12">
                <motion.p
                  className="eyebrow mb-8 text-sky"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.18 }}
                >
                  Index / Navigation
                </motion.p>

                <nav aria-label="Mobile primary">
                  <ul>
                    {navigation.map((item, index) => {
                      const active =
                        currentPath === item.href || currentPath.startsWith(`${item.href}/`);

                      return (
                        <motion.li
                          key={item.href}
                          className="border-t border-line-inverse"
                          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.55,
                            delay: reduceMotion ? 0 : 0.24 + index * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <a
                            href={item.href}
                            onClick={close}
                            aria-current={active ? 'page' : undefined}
                            className="group flex items-baseline gap-4 py-4 sm:py-5"
                          >
                            <span className="font-mono text-[0.55rem] tracking-[0.1em] text-sky">
                              {item.index}
                            </span>
                            <span className="font-display text-[clamp(2.6rem,10vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.055em] transition-colors group-hover:text-sky">
                              {item.label}
                            </span>
                            <ArrowUpRight
                              className="ml-auto h-5 w-5 text-sky opacity-0 transition-opacity group-hover:opacity-100"
                              strokeWidth={1.4}
                              aria-hidden="true"
                            />
                          </a>
                          <p className="max-w-sm pb-4 pl-8 text-[0.8rem] leading-relaxed text-sky/70">
                            {item.description}
                          </p>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                <motion.div
                  className="mt-10 grid gap-6 border-t border-line-inverse pt-6 sm:grid-cols-2"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.55 }}
                >
                  <div>
                    <p className="eyebrow text-sky">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 block font-display text-[clamp(1rem,3vw,1.35rem)] tracking-[-0.02em] underline decoration-line-inverse-strong underline-offset-4 hover:text-sky"
                    >
                      {site.email}
                    </a>
                  </div>
                  <div>
                    <p className="eyebrow text-sky">Elsewhere</p>
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                      {socialLinks.slice(0, 3).map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-mono text-[0.68rem] tracking-[0.08em] uppercase hover:text-sky"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>

              <div className="flex items-center justify-between border-t border-line-inverse px-[var(--gutter)] py-4 font-mono text-[0.55rem] tracking-[0.08em] uppercase text-sky">
                <span>{site.location}</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden="true" />
                  {site.availability}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
