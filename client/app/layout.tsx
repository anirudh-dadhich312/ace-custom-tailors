import type { Metadata } from 'next'
import { Roboto, Inter, Prompt, Playfair_Display, Open_Sans, Bebas_Neue, Bellefair } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PromoBanner from '@/components/home/PromoBanner'
import TawkChat from '@/components/chat/TawkChat'
import ClickToCall from '@/components/common/ClickToCall'
import { WishlistProvider } from '@/context/WishlistContext'
import { CartProvider } from '@/context/CartContext'
import { AuthProvider } from '@/context/AuthContext'
import { CANONICAL_URL } from '@/lib/constants'

// Body / UI font (Figma: Roboto 500/600)
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
})


const bellefair = Bellefair({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bellefair",
});

// Navigation font (Figma: Inter 500)
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

// Open Sans font for navigation
const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
})

// Promo bar font (Figma: Prompt 400)
const prompt = Prompt({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-prompt',
  display: 'swap',
})

// Hero display serif. Figma specifies "Scheherazade"; we use Playfair Display
// as the Latin serif equivalent for elegant display headings.
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

// Bebas Neue – condensed display typeface used for the Custom Made Suits hero.
const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_URL),
  title: {
    default: 'Ace Custom Tailors | Louisville KY',
    template: '%s | Ace Custom Tailors',
  },
  description:
    'Expert custom tailoring in Louisville, KY. Bespoke suits, shirts, and pants crafted to your exact measurements with premium fabrics and master craftsmanship.',
  // Google Search Console site verification. Set GOOGLE_SITE_VERIFICATION to the
  // code Google provides; renders <meta name="google-site-verification">.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${inter.variable} ${prompt.variable} ${playfair.variable} ${bellefair.variable} ${bebasNeue.variable} font-sans text-ink antialiased selection:bg-sand selection:text-black`}
      >
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <PromoBanner />
              <Header />
              <main>{children}</main>
              <Footer />
              <ClickToCall />
              <TawkChat />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </body>
    </html>
  )
}