import type { Metadata } from 'next';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ContactForm from '@/components/contact/ContactForm';
import SectionTitle from '@/components/ui/SectionTitle';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Hubungi Kami',
  description: 'Hubungi Jago Towing untuk kebutuhan towing dan derek kendaraan. Layanan 24 jam.',
  alternates: { canonical: '/hubungi-kami' },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-jago-black text-jago-text pt-24 pb-16">
      <div className="container-jago">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Hubungi Kami' }]} />
        
        <div className="mt-8 mb-12">
          <SectionTitle title="Hubungi Kami" subtitle="Siap Membantu 24/7" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="space-y-6">
            <div className="card-jago p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold uppercase text-white border-b border-jago-border pb-4 mb-6">Informasi Kontak</h2>
              
              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold uppercase text-white mb-1">Alamat</h3>
                    <p className="text-sm leading-6 text-jago-text-variant">
                      {SITE.address.business}<br />
                      {SITE.address.line}<br />
                      {SITE.address.locality}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold uppercase text-white mb-1">Telepon / WhatsApp</h3>
                    <a href={`tel:${SITE.phone}`} className="text-sm text-jago-text-variant hover:text-primary-container transition-colors">
                      {SITE.phoneDisplay} (24 Jam)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold uppercase text-white mb-1">Email</h3>
                    <a href={`mailto:${SITE.email}`} className="text-sm text-jago-text-variant hover:text-primary-container transition-colors">
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="w-full h-64 sm:h-72 rounded-lg border border-jago-border overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15810.741029419137!2d110.3392305!3d-7.8229874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57a16f6b553d%3A0xc3cb7d2c3e1e909a!2sTirtonirmolo%2C%20Kasihan%2C%20Bantul%20Regency%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Jago Towing"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
