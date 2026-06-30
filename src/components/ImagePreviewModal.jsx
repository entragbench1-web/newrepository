import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function ImagePreviewModal({ src, alt, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      {/* Image wrapper — close button sits on top-right corner of image */}
      <div className="relative" onClick={(e) => e.stopPropagation()} style={{ animation: 'imgPreviewIn 0.2s ease' }}>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white text-slate-800 shadow-lg hover:bg-slate-100 transition-colors z-10"
          aria-label="Close preview"
        >
          <X size={16} />
        </button>
        <img
          src={src}
          alt={alt || 'Preview'}
          className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain block"
        />
      </div>

      <style>{`
        @keyframes imgPreviewIn {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
