import Head from "next/head";
import { useState } from "react";
import Header from "@/components/Layout/Header/Header";
import Footer from "@/components/Layout/Footer/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    serviceType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your request! We'll contact you shortly.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      serviceType: "",
      message: "",
    });
  };

  return (
    <>
      <Head>
        <title>Contact AeroClean | Get a Free Quote</title>
      </Head>
      <video
        className="fixed inset-0 -z-10 h-full w-full object-cover"
        src="/home/background.mp4"
        loop
        muted
        playsInline
        autoPlay
      />
      <Header />
      <div className="min-h-screen pt-24 lg:pt-32">
        <div className="max-w-9xl 2xl:max-w-10xl px-7-percent 2xl:px-7.5-percent mx-auto">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <h1 className="mb-6 text-5xl text-black lg:text-7xl">
                Get a <span className="font-bold">Free Quote</span>
              </h1>
              <p className="mb-8 text-xl text-black/70">
                Ready to breathe cleaner air? Fill out the form and our team
                will get back to you within 24 hours with a customized quote for
                your needs.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-black/50">Phone</p>
                    <p className="text-lg font-medium">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-black/50">Email</p>
                    <p className="text-lg font-medium">info@aeroclean.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-black/50">Service Area</p>
                    <p className="text-lg font-medium">
                      Greater Metropolitan Area
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-2xl lg:p-12">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black/70">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-2 border-black/10 px-4 py-3 transition outline-none focus:border-black"
                      placeholder="John Smith"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black/70">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-2 border-black/10 px-4 py-3 transition outline-none focus:border-black"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black/70">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-2 border-black/10 px-4 py-3 transition outline-none focus:border-black"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black/70">
                      Service Type *
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      required
                      className="rounded-xl border-2 border-black/10 bg-white px-4 py-3 transition outline-none focus:border-black"
                    >
                      <option value="">Select a service</option>
                      <option value="residential">
                        Residential Airduct Cleaning
                      </option>
                      <option value="commercial">
                        Commercial HVAC Services
                      </option>
                      <option value="industrial">Industrial Cleaning</option>
                      <option value="dryer">Dryer Vent Cleaning</option>
                      <option value="maintenance">
                        Preventive Maintenance
                      </option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-black/70">
                    Property Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="rounded-xl border-2 border-black/10 px-4 py-3 transition outline-none focus:border-black"
                    placeholder="123 Main St, City, State 12345"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-black/70">
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="resize-none rounded-xl border-2 border-black/10 px-4 py-3 transition outline-none focus:border-black"
                    placeholder="Tell us about your needs, property size, or any specific concerns..."
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 flex h-14 items-center justify-center gap-3 rounded-full bg-black text-lg font-medium text-white transition hover:bg-black/80"
                >
                  Request Free Quote
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
