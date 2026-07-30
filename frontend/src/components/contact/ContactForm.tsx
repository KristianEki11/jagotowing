'use client';

import {
  startTransition,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { getWhatsAppUrl } from '@/data/site';

type ContactFormValues = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const initialValues: ContactFormValues = {
  name: '',
  phone: '',
  service: '',
  message: '',
};

function getErrorMessage(payload: unknown) {
  if (
    typeof payload === 'object' &&
    payload !== null &&
    'error' in payload &&
    typeof payload.error === 'string'
  ) {
    return payload.error;
  }

  return 'Pesan belum dapat dikirim. Silakan coba lagi.';
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess(false);

    if (!/^(?:\\+62|62|0)8\\d{7,12}$/.test(values.phone.replace(/[\\s-]/g, ''))) {
      setError('Masukkan nomor WhatsApp Indonesia yang valid.');
      return;
    }

    setIsSubmitting(true);

    try {
      const message = `Halo Jago Towing, nama saya ${values.name}. Saya membutuhkan layanan ${values.service}. ${values.message}`;
      
      // Attempt API call if backend endpoint exists
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
      } catch (apiError) {
        console.warn('API contact endpoint not available, falling back to WhatsApp:', apiError);
      }

      // Always direct user to WhatsApp for immediate response
      window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');

      startTransition(() => {
        setSuccess(true);
        setValues(initialValues);
      });
    } catch (submissionError: unknown) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Terjadi kesalahan saat mengirim pesan.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card-jago h-fit border-t-2 border-t-primary-container p-5 sm:p-6 md:p-8">
      <p className="eyebrow">Respons Cepat</p>
      <h2 className="mt-3 font-heading text-3xl font-bold uppercase text-white">Kirim Pesan</h2>
      <p className="mt-3 leading-7 text-jago-text-secondary">
        Jelaskan kebutuhan Anda. Setelah pesan diterima, WhatsApp akan terbuka agar koordinasi bisa lebih cepat.
      </p>

      <div className="mt-6" aria-live="polite">
        {success && (
          <p className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-200">
            Pesan berhasil dikirim. Kami juga membuka WhatsApp untuk melanjutkan koordinasi.
          </p>
        )}
        {error && (
          <p className="rounded-lg border border-primary-container/40 bg-primary-container/10 p-4 text-sm leading-6 text-red-100">
            {error}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="field-label">
            Nama Lengkap
          </label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={handleChange}
            required
            autoComplete="name"
            className="field-control"
            placeholder="Masukkan nama Anda"
          />
        </div>

        <div>
          <label htmlFor="phone" className="field-label">
            Nomor WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            required
            autoComplete="tel"
            inputMode="tel"
            className="field-control"
            placeholder="0812xxxxxxx"
          />
        </div>

        <div>
          <label htmlFor="service" className="field-label">
            Layanan
          </label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={handleChange}
            required
            className="field-control"
          >
            <option value="" disabled>
              Pilih layanan
            </option>
            <option value="Towing Mobil">Towing Mobil</option>
            <option value="Towing Hidrolis">Towing Hidrolis</option>
            <option value="Towing Moge">Towing Moge</option>
            <option value="Ekspedisi Alat Berat">Ekspedisi Alat Berat</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="field-label">
            Pesan atau Kendala
          </label>
          <textarea
            id="message"
            name="message"
            value={values.message}
            onChange={handleChange}
            required
            rows={5}
            className="field-control resize-y"
            placeholder="Lokasi, jenis kendaraan, tujuan, dan kebutuhan Anda"
          />
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan'}
        </button>
      </form>
    </section>
  );
}
