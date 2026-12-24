export const metadata = {
  title: 'Classic Furnishing | Coming soon',
  description: 'The Classic Furnishing website is coming soon.',
  robots: { index: false, follow: false },
};

export default function ComingSoon() {
  return (
    <main className="grid min-h-screen place-content-center justify-items-center gap-6 bg-cream px-6 text-center text-ink">
      <img src="/images/logo-header.webp" alt="Classic Furnishing" className="w-64 max-w-full" />
      <h1 className="text-4xl font-semibold text-brand md:text-6xl">Coming soon</h1>
      <p className="max-w-md text-lg">
        Curtains, blinds, flooring and custom furnishing in Thrissur. Our new website is on its way.
      </p>
    </main>
  );
}
