import './globals.css';

export const metadata = {
  title: 'NetraNext — Smart Attendance & Travel Tracking for Field Teams',
  description:
    'AI face-verified attendance, group check-in for non-smartphone workers, geofenced check-in, live GPS & trip tracking, AI odometer OCR and automatic expense claims — synced straight into ERPNext HRMS.',
  alternates: { canonical: 'https://netranext.com/' },
  openGraph: {
    title: 'NetraNext — See your whole field team. Clearly.',
    description: 'Face-verified attendance, GPS trip tracking and auto expense claims for ERPNext HRMS.',
    type: 'website',
    url: 'https://netranext.com/',
    siteName: 'NetraNext',
    images: [{ url: 'https://netranext.com/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NetraNext — See your whole field team. Clearly.',
    description: 'Face-verified attendance, GPS trip tracking and auto expense claims for ERPNext HRMS.',
    images: ['https://netranext.com/og-image.png'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'NetraNext',
      url: 'https://netranext.com/',
      logo: 'https://netranext.com/og-image.png',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'NetraNext',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, Web',
      description:
        'AI face-verified attendance, geofenced check-in, group attendance for non-smartphone workers, GPS trip tracking, AI odometer reading and automatic expense claims — synced with ERPNext HRMS.',
      url: 'https://netranext.com/',
      featureList:
        'Face recognition attendance, Geofenced check-in, Group attendance, Live GPS tracking, Trip tracking, Odometer OCR, Expense claims, ERPNext HRMS integration',
      offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder' },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
