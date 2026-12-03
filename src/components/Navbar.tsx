import React, {
  CSSProperties,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV_ITEMS = [
  { to: "/", label: "Início", end: true },
  { to: "/sistemas", label: "Sistemas" },
  { to: "/protheus", label: "Protheus" },
  { to: "/hardware", label: "Hardware & IoT" },
  { to: "/contato", label: "Contato" },
];
const MENU_EXIT_MS = 200;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState({ x: 0, width: 0, visible: false });
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const { pathname } = useLocation();

  const closeMenu = useCallback((restoreFocus = false) => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    clearTimeout(closeTimer.current);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setClosing(!reducedMotion);
    if (!reducedMotion) {
      closeTimer.current = setTimeout(() => setClosing(false), MENU_EXIT_MS);
    }
    if (restoreFocus) buttonRef.current?.focus({ preventScroll: true });
  }, []);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    openRef.current = true;
    setClosing(false);
    setOpen(true);
  };

  useEffect(() => { closeMenu(); }, [pathname, closeMenu]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let disposed = false;
    const measure = () => {
      if (disposed) return;
      const active = nav.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
      if (!active || !nav.getClientRects().length) {
        setIndicator(current => ({ ...current, visible: false }));
        return;
      }
      const navBounds = nav.getBoundingClientRect();
      const activeBounds = active.getBoundingClientRect();
      setIndicator({
        x: activeBounds.left - navBounds.left,
        width: activeBounds.width,
        visible: true,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    window.addEventListener("resize", measure, { passive: true });
    void document.fonts.ready.then(measure);
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true);
    };
    const desktop = window.matchMedia("(min-width: 900px)");
    const onResize = () => { if (desktop.matches) closeMenu(); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      clearTimeout(closeTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [closeMenu]);

  const menuVisible = open || closing;
  const indicatorStyle = {
    "--indicator-x": `${indicator.x}px`,
    "--indicator-width": `${indicator.width}px`,
    opacity: indicator.visible ? 1 : 0,
  } as CSSProperties;

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? " is-scrolled" : ""}${menuVisible ? " has-menu" : ""}`}
      onBlur={event => {
        if (openRef.current && event.relatedTarget instanceof Node &&
          !headerRef.current?.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <div className="container header-inner">
        <Link className="header-brand" to="/" aria-label="KINGSLITYC — página inicial" onClick={() => closeMenu()}>
          <Logo />
        </Link>
        <nav ref={navRef} className="header-nav" aria-label="Navegação principal">
          <span className="nav-active-indicator" style={indicatorStyle} aria-hidden="true" />
          {NAV_ITEMS.map(item => (
            <NavLink key={item.to} to={item.to} end={item.end}>{item.label}</NavLink>
          ))}
        </nav>
        <Link to="/contato" className="header-contact" aria-current={pathname === "/contato" ? "page" : undefined}>
          <span>Iniciar um projeto</span><ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <button
          ref={buttonRef}
          className="header-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => open ? closeMenu(true) : openMenu()}
        >
          <span className={`header-toggle-icon${open ? " is-open" : ""}`}>
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </span>
        </button>
      </div>
      <button
        className="header-backdrop"
        type="button"
        tabIndex={-1}
        aria-label="Fechar menu de navegação"
        aria-hidden={!open}
        data-state={open ? "open" : "closing"}
        hidden={!menuVisible}
        onClick={() => closeMenu(true)}
      />
      <nav
        ref={node => { node?.toggleAttribute("inert", !open); }}
        id="mobile-navigation"
        className="header-mobile"
        aria-label="Navegação mobile"
        aria-hidden={!open}
        data-state={open ? "open" : "closing"}
        hidden={!menuVisible}
      >
        <div className="container">
          {NAV_ITEMS.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={{ "--nav-order": index } as CSSProperties}
              onClick={() => closeMenu(pathname === item.to)}
            >
              {item.to === "/contato" ? "Iniciar um projeto" : item.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
