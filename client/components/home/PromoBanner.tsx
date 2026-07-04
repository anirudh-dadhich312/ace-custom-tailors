import Link from 'next/link'

// Top utility bar (Figma: black bar with offer text + Create Account + socials).
const SOCIALS = [
  { label: 'LinkedIn', href: '#', d: 'M4.98 3.5a2 2 0 11-.02 4 2 2 0 01.02-4zM3 8.98h4V21H3V8.98zM10 8.98h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.34c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21h-4V8.98z' },
  { label: 'Instagram', href: '#', d: 'M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 00-.88-1.35 3.6 3.6 0 00-1.35-.88c-.41-.16-1.03-.35-2.17-.4C15.5 4.01 15.15 4 12 4zm0 3.06A4.94 4.94 0 1112 17a4.94 4.94 0 010-9.88zm0 1.8a3.14 3.14 0 100 6.28 3.14 3.14 0 000-6.28zm5.13-.92a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z' },
  { label: 'Facebook', href: '#', d: 'M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z' },
  { label: 'X', href: '#', d: 'M17.53 3h3.06l-6.69 7.64L21.75 21h-6.16l-4.82-6.3L5.25 21H2.18l7.15-8.17L2.25 3h6.32l4.36 5.77L17.53 3zm-1.08 16.2h1.7L7.62 4.72H5.8L16.45 19.2z' },
]

export default function PromoBanner() {
  return (
    <div className="bg-[#1C1811] text-white">
      <div className="container-site flex items-center justify-between gap-4 py-2 text-xs">
        <div className="w-[70%] overflow-hidden">
              <div className="marquee-track inline-flex whitespace-nowrap text-xs font-nav text-ink/70">
                <span className="mx-8 text-white">✨ Exciting offers are available, shop now to grab them!</span>
                <span className="mx-8 text-white">🎉 Free shipping on orders over $200</span>
                <span className="mx-8 text-white">👔 Custom suits starting at $499</span>
                <span className="mx-8 text-white">✨ Exciting offers are available, shop now to grab them!</span>
                <span className="mx-8 text-white">🎉 Free shipping on orders over $200</span>
                <span className="mx-8 text-white">👔 Custom suits starting at $499</span>
                {/* Duplicate for seamless loop */}
                <span className="mx-8 text-white">✨ Exciting offers are available, shop now to grab them!</span>
                <span className="mx-8 text-white">🎉 Free shipping on orders over $200</span>
                <span className="mx-8 text-white">👔 Custom suits starting at $499</span>
                <span className="mx-8 text-white">✨ Exciting offers are available, shop now to grab them!</span>
                <span className="mx-8 text-white">🎉 Free shipping on orders over $200</span>
                <span className="mx-8 text-white">👔 Custom suits starting at $499</span>
              </div>
            </div>
        <div className="hidden items-center gap-3 sm:flex">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="text-white/80 transition-colors hover:text-gold-bright"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
