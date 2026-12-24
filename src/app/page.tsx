import Image from 'next/image';
import { categories, photos } from './portfolio/photos';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="hero-section flex min-h-screen flex-col items-center justify-center overflow-hidden text-center">
        <div className="hero-content">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">
            Capturing Your Moments
          </h1>
          <p className="mb-12 max-w-2xl text-lg text-gray-600 md:text-xl">
            Professional photography for weddings, portraits, events, and more.
            Let us tell your story through our lens.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/portfolio"
              className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition"
            >
              View Portfolio
            </a>
            <a
              href="/booking"
              className="rounded-lg border-2 border-gray-400 px-8 py-3 font-semibold hover:bg-white hover:text-slate-900 transition"
            >
              Book Now
            </a>
          </div>
        </div>
        <div className="hero-preview" aria-hidden="true">
          {categories.map((category) => {
            const previewPhotos = photos.filter((photo) => photo.category === category).slice(0, 5);

            return (
              <div className="hero-preview-row" key={category}>
                <span className="hero-preview-label">{category}</span>
                <div className="hero-preview-track">
                  {[0, 1].map((copy) => (
                    <div className="hero-preview-group" key={copy}>
                      {previewPhotos.map((photo) => (
                        <div className="hero-preview-photo" key={photo.id}>
                          <Image
                            src={photo.src}
                            alt=""
                            fill
                            sizes="(max-width: 880px) 176px, 20vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 px-4 py-16 text-center text-white md:px-8">
        <h3 className="mb-4 text-3xl font-bold">Ready to book?</h3>
        <p className="mb-8 text-lg">Contact us today to discuss your photography needs.</p>
        <a
          href="/contact"
          className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 hover:bg-gray-100 transition"
        >
          Get in Touch
        </a>
      </section>
    </main>
  );
}
