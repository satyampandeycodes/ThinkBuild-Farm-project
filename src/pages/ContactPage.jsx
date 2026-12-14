import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Globe2, Building2, CheckCircle2, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPANY, PRODUCTS } from '../data/siteData';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || 'Banana Leaves';

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    destinationCountry: '',
    productCategory: initialProduct,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const paramProduct = searchParams.get('product');
    if (paramProduct) {
      setFormData((prev) => ({ ...prev, productCategory: paramProduct }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please complete your name, business email, and enquiry details.');
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      destinationCountry: '',
      productCategory: 'Banana Leaves',
      message: '',
    });
  };

  return (
    <div>
      {/* Full-Bleed Photographic Export Trade Hero */}
      <section className="relative overflow-hidden bg-[#142419] pt-24 pb-10 md:pt-38 md:pb-20 text-white">
        <img
          src="/media/contact-hero.jpg"
          alt="Authentic whole Indian export spices including cardamom, cloves, and cassia"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,36,25,0.88) 0%, rgba(27,94,32,0.65) 55%, rgba(20,36,25,0.34) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <p className="border-l-2 border-[#7CB342] pl-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8F5E9]/90">
              Business Enquiries — {COMPANY.location}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Contact{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                {COMPANY.name}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/90 leading-relaxed">
              Connect directly with our export desk in {COMPANY.location} to discuss product
              sourcing, quality specifications, and worldwide trade partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F7FAF7] pt-8 pb-8 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
            {/* Left Company Details Card — Equal Height & Width */}
            <Reveal className="lg:col-span-6 flex">
              <div className="flex h-full w-full flex-col justify-between rounded-[20px] sm:rounded-[24px] border border-[#DCE5DE] bg-white p-5 sm:p-9 shadow-[0_12px_36px_rgba(20,36,25,0.05)]">
                <div>
                  <h2 className="text-2xl font-semibold text-[#142419]">
                    Company Information
                  </h2>
                  <p className="mt-3 text-sm text-[#526358] leading-relaxed">
                    {COMPANY.about}
                  </p>

                  <div className="mt-7 space-y-5 border-t border-[#DCE5DE] pt-6">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#526358]">
                          Business Name &amp; Industry
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#142419]">
                          {COMPANY.name} — {COMPANY.industry}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#526358]">
                          Business Location
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#142419]">
                          {COMPANY.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                        <Globe2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#526358]">
                          Target Market
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#142419]">
                          {COMPANY.targetMarket}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Integrated Export Categories Selector */}
                <div className="mt-8 pt-6 border-t border-[#DCE5DE]">
                  <div className="rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1B5E20]">
                      Available Export Categories
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {PRODUCTS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, productCategory: p.name }))
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            formData.productCategory === p.name
                              ? 'bg-[#1B5E20] text-white'
                              : 'bg-white text-[#142419] border border-[#DCE5DE] hover:border-[#43A047]'
                          }`}
                        >
                          {p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Interactive Business Enquiry Form Card — Equal Height & Width */}
            <Reveal delay={100} className="lg:col-span-6 flex">
              <div className="flex h-full w-full flex-col justify-between rounded-[20px] sm:rounded-[24px] border border-[#DCE5DE] bg-white p-5 sm:p-9 shadow-[0_12px_36px_rgba(20,36,25,0.05)]">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F5E9] text-[#1B5E20]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold text-[#142419]">
                      Business Enquiry Recorded
                    </h2>
                    <p className="mt-2 text-sm text-[#526358] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#142419]">{formData.fullName}</strong>.
                      Your enquiry regarding{' '}
                      <strong className="text-[#1B5E20]">{formData.productCategory}</strong> has
                      been prepared for review.
                    </p>

                    <div className="mt-6 rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] p-5 text-left text-xs text-[#526358] space-y-2 max-w-md mx-auto">
                      <div>
                        <span className="font-semibold text-[#142419]">Product:</span>{' '}
                        {formData.productCategory}
                      </div>
                      {formData.companyName && (
                        <div>
                          <span className="font-semibold text-[#142419]">Company:</span>{' '}
                          {formData.companyName}
                        </div>
                      )}
                      {formData.destinationCountry && (
                        <div>
                          <span className="font-semibold text-[#142419]">Destination:</span>{' '}
                          {formData.destinationCountry}
                        </div>
                      )}
                      <div>
                        <span className="font-semibold text-[#142419]">Email:</span>{' '}
                        {formData.email}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 inline-flex items-center justify-center rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between space-y-5">
                    <div>
                      <h2 className="text-2xl font-semibold text-[#142419]">
                        Send a Business Enquiry
                      </h2>
                      <p className="mt-1.5 text-sm text-[#526358]">
                        International buyers and importers can share their sourcing requirements
                        below.
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#5B2C6F]/30 bg-[#5B2C6F]/5 px-4 py-3 text-xs font-medium text-[#5B2C6F]"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-[#142419] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-2.5 text-sm text-[#142419] placeholder:text-[#526358]/60 focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="companyName"
                          className="block text-xs font-semibold text-[#142419] mb-1.5"
                        >
                          Company / Importer Name
                        </label>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Organization name"
                          className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-2.5 text-sm text-[#142419] placeholder:text-[#526358]/60 focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#142419] mb-1.5"
                        >
                          Business Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="buyer@company.com"
                          className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-2.5 text-sm text-[#142419] placeholder:text-[#526358]/60 focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="destinationCountry"
                          className="block text-xs font-semibold text-[#142419] mb-1.5"
                        >
                          Destination Market / Country
                        </label>
                        <input
                          id="destinationCountry"
                          name="destinationCountry"
                          type="text"
                          value={formData.destinationCountry}
                          onChange={handleChange}
                          placeholder="e.g. UAE, UK, Singapore"
                          className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-2.5 text-sm text-[#142419] placeholder:text-[#526358]/60 focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="productCategory"
                        className="block text-xs font-semibold text-[#142419] mb-1.5"
                      >
                        Product Category
                      </label>
                      <select
                        id="productCategory"
                        name="productCategory"
                        value={formData.productCategory}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-2.5 text-sm text-[#142419] focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="Banana Leaves">Banana Leaves</option>
                        <option value="Onion">Onion</option>
                        <option value="Corn">Corn</option>
                        <option value="Spices">Spices</option>
                        <option value="Multiple Products">Multiple Products</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#142419] mb-1.5"
                      >
                        Enquiry Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share required product specifications, packaging preferences, or import schedule..."
                        className="w-full rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-4 py-3 text-sm text-[#142419] placeholder:text-[#526358]/60 focus:border-[#43A047] focus:bg-white focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#43A047] hover:bg-[#1B5E20] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
                    >
                      <span>Submit Business Enquiry</span>
                      <Send className="h-4 w-4 stroke-[2]" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
