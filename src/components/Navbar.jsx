import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import logoImg from '../assets/logo_xfloor.png';

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Studio', href: '#studio' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Why xFloor', href: '#why' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Social Impact', href: '#social-impact' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Technology', href: '#technology' },
];

function XFloorLogo() {
  return (
    <a
      href="#"
      className="flex items-center gap-2 group"
      onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
    >
      <img src={logoImg} alt="xFloor" className="w-8 h-8 object-contain dark:invert" />
      <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">xFloor.ai</span>
    </a>
  );
}

function ProfileAvatar({ name, avatarUrl, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = name ? name.trim().charAt(0).toUpperCase() : '?';
  const showImg = avatarUrl && !imgFailed;

  return (
    <button
      onClick={onClick}
      className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
      aria-label="Profile menu"
    >
      {showImg
        ? <img src={avatarUrl} alt={name} className="w-full h-full object-cover" onError={() => setImgFailed(true)} />
        : initials}
    </button>
  );
}

export default function Navbar({ dark, toggleTheme, session, onLoginClick, onLogout, onCreateFloor }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileProfileMenuOpen, setMobileProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const mobileProfileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = navLinks.map(l => l.href.replace('#', ''));
    const updateActive = () => {
      const navH = 64;
      let best = '';
      let bestDist = Infinity;
      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top - navH;
        if (top <= 10) {
          const dist = Math.abs(top);
          if (dist < bestDist) { bestDist = dist; best = id; }
        }
      });
      setActiveSection(best);
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', updateActive);
    };
  }, []);

  // Close profile menu on outside click
  useEffect(() => {
    if (!profileMenuOpen) return;
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [profileMenuOpen]);

  useEffect(() => {
    if (!mobileProfileMenuOpen) return;
    function handleClick(e) {
      if (mobileProfileRef.current && !mobileProfileRef.current.contains(e.target)) {
        setMobileProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileProfileMenuOpen]);

  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isActive = (href) => activeSection === href.replace('#', '');

  const handleCreateFloor = (e) => {
    e.preventDefault();
    setOpen(false);
    onCreateFloor();
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-800' : 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm'}`}>
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <XFloorLogo />

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-0 xl:gap-0">
            {navLinks.map(link => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNav(e, link.href)}
                  className="relative px-1.5 xl:px-3 py-2 text-[11px] xl:text-xs font-medium transition-all duration-150 flex flex-col items-center whitespace-nowrap"
                >
                  <span className={active ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'}>
                    {link.label}
                  </span>
                  {active && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
                      style={{ height: '2px', width: '60%', background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)' }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right CTAs — Create a Floor → Login/Avatar */}
          <div className="hidden lg:flex items-center gap-2">
            <ThemeToggle dark={dark} toggle={toggleTheme} />

            {/* Create a Floor */}
            <button
              onClick={handleCreateFloor}
              className="px-4 py-2 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-md"
              style={{ background: 'linear-gradient(90deg,#4facf7,#7c6ff7,#9b59f5)' }}
            >
              Create a Floor
            </button>

            {/* Login or Profile avatar */}
            {session ? (
              <div className="relative" ref={profileRef}>
                <ProfileAvatar
                  name={session.name}
                  avatarUrl={session.avatarUrl}
                  onClick={() => setProfileMenuOpen(v => !v)}
                />
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-1 z-50">
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        const floorId = session.floorId || session.profileFloorId;
                        if (floorId) window.open(`https://xfloor.ai/${floorId}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="w-full text-left px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-t-2xl"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{session.name}</p>
                    </button>
                    {[
                      { label: 'Dashboard', href: 'https://xfloor.ai/dashboard' },
                      { label: 'Points', href: 'https://xfloor.ai/points' },
                      { label: 'Billing', href: 'https://xfloor.ai/billing' },
                      { label: 'Account Settings', href: 'https://xfloor.ai/accountSettings' },
                    ].map(item => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setProfileMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                    <div className="border-t border-slate-100 dark:border-slate-800 mt-1">
                      <button
                        onClick={() => { setProfileMenuOpen(false); onLogout(); }}
                        className="w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors rounded-b-2xl"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile: theme + hamburger + profile/login */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle dark={dark} toggle={toggleTheme} />

            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              aria-label="Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>

            {session ? (
              <div className="relative" ref={mobileProfileRef}>
                <ProfileAvatar
                  name={session.name}
                  avatarUrl={session.avatarUrl}
                  onClick={() => setMobileProfileMenuOpen(v => !v)}
                />
                {mobileProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-1 z-50">
                    <button
                      onClick={() => {
                        setMobileProfileMenuOpen(false);
                        const floorId = session.floorId || session.profileFloorId;
                        if (floorId) window.open(`https://xfloor.ai/${floorId}`, '_blank', 'noopener,noreferrer');
                      }}
                      className="w-full text-left px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-t-2xl"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{session.name}</p>
                    </button>
                    {[
                      { label: 'Dashboard', href: 'https://xfloor.ai/dashboard' },
                      { label: 'Points', href: 'https://xfloor.ai/points' },
                      { label: 'Billing', href: 'https://xfloor.ai/billing' },
                      { label: 'Account Settings', href: 'https://xfloor.ai/accountSettings' },
                    ].map(item => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileProfileMenuOpen(false)}
                        className="block px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                    <div className="border-t border-slate-100 dark:border-slate-800 mt-1">
                      <button
                        onClick={() => { setMobileProfileMenuOpen(false); onLogout(); }}
                        className="w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors rounded-b-2xl"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => { setOpen(false); onLoginClick(); }}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                aria-label="Login"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
              </button>
            )}

          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 px-4 pb-4 pt-2">
          {navLinks.map(link => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={e => handleNav(e, link.href)}
                className={`flex items-center py-3 text-sm font-medium border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors ${active ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400'}`}
              >
                {link.label}
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />}
              </a>
            );
          })}
          <div className="flex flex-col gap-2 mt-4">
            <button
              onClick={handleCreateFloor}
              className="text-center px-4 py-2.5 text-sm font-semibold text-white rounded-xl hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(90deg,#4facf7,#7c6ff7,#9b59f5)' }}
            >
              Create a Floor
            </button>
            {session ? (
              <button
                onClick={() => { setOpen(false); onLogout(); }}
                className="text-center px-4 py-2.5 text-sm font-semibold text-rose-600 border border-rose-200 rounded-xl hover:bg-rose-50 transition-colors"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => { setOpen(false); onLoginClick(); }}
                className="text-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
