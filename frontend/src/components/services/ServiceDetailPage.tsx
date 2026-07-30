import SkeletonImage from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import SectionTitle from '@/components/ui/SectionTitle';
import { getWhatsAppUrl } from '@/data/site';
import { getService, type ServiceDetail } from '@/data/services';

type ServiceDetailPageProps = {
  service: ServiceDetail;
};

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const relatedServices = service.relatedSlugs
    .map((slug) => getService(slug))
    .filter((related): related is ServiceDetail => Boolean(related));

  return (
    <main className="min-h-screen bg-jago-black pb-16 text-jago-text">
      <section className="relative isolate min-h-[28rem] overflow-hidden border-b border-jago-border pt-20 sm:min-h-[32rem]">
        <SkeletonImage
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jago-black via-jago-black/75 to-jago-black/20 z-20 pointer-events-none" />
        <div className="container-jago relative flex min-h-[28rem] flex-col justify-end pb-10 pt-12 sm:min-h-[32rem] sm:pb-14">
          <Breadcrumb
            inverse
            items={[
              { label: 'Beranda', href: '/' },
              { label: 'Layanan', href: '/layanan' },
              { label: service.title },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow">{service.eyebrow}</p>
            <h1 className="mt-3 font-heading text-4xl font-bold uppercase leading-[0.9] tracking-tight text-white sm:text-5xl md:text-7xl">
              {service.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="container-jago grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-24">
        <article className="min-w-0">
          <SectionTitle
            title={service.contentTitle}
            subtitle={service.contentSubtitle}
            className="mb-8"
          />

          <div className="space-y-10 text-base leading-8 text-jago-text-variant sm:text-lg">
            {service.content.map((section, index) => {
              const List = section.ordered ? 'ol' : 'ul';

              return (
                <section key={`${section.title ?? 'content'}-${index}`}>
                  {section.title && (
                    <h2 className="mb-4 font-heading text-2xl font-bold uppercase tracking-wide text-white">
                      {section.title}
                    </h2>
                  )}
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-5 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                  {section.items && (
                    <List
                      className={`space-y-3 ${section.ordered ? 'list-decimal pl-6 marker:text-primary-container' : ''}`}
                    >
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          {!section.ordered && (
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-container" />
                          )}
                          <span>{item}</span>
                        </li>
                      ))}
                    </List>
                  )}
                </section>
              );
            })}
          </div>

          {service.featureCards && (
            <section className="mt-12">
              <h2 className="mb-5 font-heading text-2xl font-bold uppercase tracking-wide text-white">
                Jenis Unit yang Ditangani
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {service.featureCards.map((feature) => (
                  <article key={feature.title} className="card-jago p-6">
                    <h3 className="font-heading text-xl font-bold uppercase text-primary-container">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-jago-text-secondary">
                      {feature.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="lg:pt-2">
          <div className="card-jago border-t-2 border-t-primary-container p-6 lg:sticky lg:top-28">
            <p className="eyebrow">Siap Membantu</p>
            <h2 className="mt-3 font-heading text-2xl font-bold uppercase text-white">
              {service.sidebarTitle}
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-6 text-jago-text-variant">
              {service.sidebarItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-container" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={getWhatsAppUrl(
                `Halo Jago Towing, saya ingin berkonsultasi tentang ${service.title}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8 flex w-full items-center justify-center text-center"
            >
              Konsultasi via WhatsApp
            </a>
          </div>
        </aside>
      </section>

      {service.processSteps && (
        <section className="border-y border-jago-border bg-jago-surface">
          <div className="container-jago py-16 lg:py-24">
            <SectionTitle title="Proses Kerja" subtitle="Sistematis dan Aman" className="mb-10" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {service.processSteps.map((step) => (
                <article key={step.number} className="card-jago relative overflow-hidden p-6">
                  <span className="absolute -right-2 -top-6 font-heading text-8xl font-bold leading-none text-primary-container/10">
                    {step.number}
                  </span>
                  <div className="relative">
                    <p className="eyebrow">{step.number}</p>
                    <h3 className="mt-3 font-heading text-xl font-bold uppercase text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-jago-text-variant">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.faqs && (
        <section className="container-jago max-w-5xl py-16 lg:py-24">
          <SectionTitle title="Tanya Jawab" className="mb-8" />
          <div className="space-y-3">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group card-jago [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-6 p-5 font-heading text-lg font-bold uppercase tracking-wide text-white sm:p-6">
                  <span>{faq.question}</span>
                  <span className="text-2xl text-primary-container transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-6 leading-7 text-jago-text-variant sm:px-6">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="container-jago pt-4">
        <div className="border-t border-jago-border py-16 lg:py-20">
          <SectionTitle title="Layanan Lainnya" className="mb-8" />
          <div className="grid gap-4 md:grid-cols-2">
            {relatedServices.map((related) => (
              <Link
                key={related.slug}
                href={`/layanan/${related.slug}`}
                className="group card-jago flex items-center justify-between gap-5 p-6"
              >
                <span>
                  <span className="block font-heading text-xl font-bold uppercase text-white transition-colors group-hover:text-primary-container">
                    {related.cardTitle}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-jago-text-secondary">
                    {related.description}
                  </span>
                </span>
                <span className="shrink-0 text-xl text-primary-container transition-transform duration-200 group-hover:translate-x-1">
                  -&gt;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
