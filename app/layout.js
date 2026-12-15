import './globals.css';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import EmaarIntro from '@/components/EmaarIntro';

export const metadata = {
  title: 'Emaar Crescent Bay Karachi',
  description: 'Luxury seafront apartments for sale, rent, and booking in Emaar Karachi.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased relative">
        <EmaarIntro enabled={true} duration={4600} videoSrc="/videos/karachi-sea-view.mp4" />

        <div className="flex-1 w-full">
          {children}
        </div>
        <Footer />
        
        {/* Floating WhatsApp Quick Advisory */}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}