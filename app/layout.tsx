import type { Metadata } from 'next'
import Script from 'next/script'
import localFont from 'next/font/local'
import AMLBanner from '@/components/nav/AMLBanner'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import SmoothScroll from '@/components/ui/SmoothScroll'
import { LEGAL_SERVICE_JSON_LD } from '@/lib/seo'
import './globals.css'

// Fonts are self-hosted from app/fonts (the Latin variable files Google Fonts serves for
// Fraunces v39 and Inter v21). next/font/google builds started failing on 9 Dec 2026: Google now
// lists some files at extensionless fonts.gstatic.com/l/font?kit= URLs, which Next 14's
// loader cannot parse, so any build without a font cache failed. Weight ranges match what
// was requested from Google before (Fraunces 400-600 upright and italic, Inter 300-600).
const fraunces = localFont({
  src: [
    { path: './fonts/fraunces-latin.woff2', weight: '400 600', style: 'normal' },
    { path: './fonts/fraunces-italic-latin.woff2', weight: '400 600', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

const inter = localFont({
  src: [{ path: './fonts/inter-latin.woff2', weight: '300 600', style: 'normal' }],
  variable: '--font-body',
  display: 'swap',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.stevenmclark.com.au'),
  title: {
    default: 'Steven M Clark Lawyers, Gawler.',
    template: '%s',
  },
  description:
    "Gawler's general law practice since 1985. Family, estates, property, business and Public Notary services.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-AU" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N2ZSJVLJ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9HMHVNBY0B"
          strategy="afterInteractive"
        />
        <Script
          id="ga4"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-9HMHVNBY0B');`,
          }}
        />
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N2ZSJVLJ');`,
          }}
        />
        {/* Microsoft Clarity: production only, and only once NEXT_PUBLIC_CLARITY_ID is set on Vercel */}
        {process.env.NEXT_PUBLIC_CLARITY_ID && process.env.VERCEL_ENV === 'production' && (
          <Script
            id="ms-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","${process.env.NEXT_PUBLIC_CLARITY_ID}");`,
            }}
          />
        )}
        <SmoothScroll />
        <AMLBanner />
        <Nav />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: LEGAL_SERVICE_JSON_LD }}
        />
      </body>
    </html>
  )
}
