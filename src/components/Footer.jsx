import logoImg from '../assets/logo_xfloor.png';

export default function Footer() {
  const handleTwitterClick = () => {
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = 'xfloorstudio://';
      setTimeout(() => { window.location.href = 'https://x.com/xfloorstudio'; }, 3000);
    } else {
      window.location.href = 'https://x.com/xfloorstudio';
    }
  };

  return (
    <footer className="bg-gradient-to-r from-[#0f172a] to-[#1e1b4b] text-gray-400 border-t border-white/5">
      <div className="w-full px-6 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1.5fr] gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logoImg} alt="xFloor" className="w-9 h-9 object-contain" />
            <span className="text-xl font-bold text-white">xFloor.ai</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs font-medium">
            <span className="text-blue-400">Model your world.</span>{' '}
            <span className="text-purple-400">Let AI</span>{' '}
            <span className="text-violet-400">operate</span>{' '}
            <span className="text-pink-400">in it.</span>
          </p>
          <button
            onClick={handleTwitterClick}
            className="mt-5 text-gray-500 hover:text-white transition-colors"
            aria-label="X / Twitter"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </button>
        </div>

        {/* Company + Contact */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="/AboutUs" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="https://xfloor.ai/team" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Team</a></li>
            <li><a href="https://xfloor.ai/FAQs" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">FAQs</a></li>
          </ul>
          <h4 className="text-white font-semibold text-sm mt-7 mb-3">Contact</h4>
          <ul className="space-y-1.5 text-sm">
            <li>contact@ipomo.in</li>
            <li>81399-99903</li>
            <li>WhatsApp: 81399-99904</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="https://xfloor.ai/ipomo/blog1551084548304/1707637983097" target="_blank" rel="noreferrer"
                className="hover:text-white transition-colors">Privacy Policy</a>
            </li>
            <li>
              <a href="https://xfloor.ai/ipomo/blog1551084548304/1642341504453" target="_blank" rel="noreferrer"
                className="hover:text-white transition-colors">Terms of Service</a>
            </li>
          </ul>
        </div>

        {/* Download */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-2">Download Our App</h4>
          <p className="text-xs text-gray-500 mb-4">Available on App Store and Play Store</p>
          <div className="flex flex-col gap-3">
            <a href="https://apps.apple.com/us/app/floor-so/id1154385337?ls=1" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              App Store
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.ipomo.room&pli=1" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3.18 23.76c.3.17.64.24.99.2l12.45-7.19-2.63-2.63-10.81 9.62zm-1.76-20.5C1.16 3.67 1 4.1 1 4.59v14.82c0 .49.16.92.42 1.24l.07.06 8.3-8.3v-.2L1.49 3.2l-.07.06zM20.1 10.7l-2.56-1.48-2.93 2.93 2.93 2.93 2.59-1.5c.74-.43.74-1.45-.03-1.88zM4.17.24l12.45 7.19-2.63 2.63L3.18.44A1.18 1.18 0 014.17.24z"/>
              </svg>
              Google Play
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-4 text-center text-xs text-gray-600">
        © 2026 xFloor.ai – All Rights Reserved.
      </div>
    </footer>
  );
}
