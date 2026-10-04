import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";
import InquiryForm from "../components/forms/InquiryForm";
import InquiryPopup from "../components/forms/InquiryPopup";
import Testimonials from "../components/Testimonials";
import Hero from "../components/Hero";
import SEO from "../components/SEO";

import ServicesShowcase from "../components/ServicesShowcase";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const Home = () => {
  const [showInquiry, setShowInquiry] = useState(false);

  const scrollToWhyChooseUs = () => {
    const element = document.getElementById("why-choose-us");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <SEO
        title="Best Study Abroad Consultants in Delhi"
        description="Top study abroad consultants in Delhi offering student visa, admission & MBBS abroad guidance. Start your global career today."
        keywords="study abroad consultants India, best study abroad consultants in Delhi, student visa consultants India, overseas education consultants, study abroad consultancy services, abroad education consultants Delhi, study abroad guidance India, international education consultants, visa consultancy services India, study abroad experts India, MBBS in Russia for Indian students, study MBBS in Russia fees, low cost MBBS in Russia, Russia medical universities for Indians, MBBS Russia admission 2026, MBBS in Georgia for Indian students, study MBBS in Georgia fees, Georgia MBBS consultants India, MBBS in Uzbekistan for Indian students, Uzbekistan MBBS consultants, MBBS in Kazakhstan for Indian students, Kazakhstan MBBS consultants India, MBBS in Germany for Indian students, study medicine in Germany, free MBBS in Germany, MBBS in Romania for Indian students, MBBS in Bulgaria for Indian students, MBBS in Serbia for Indian students, MBBS in Bosnia for Indian students, MBBS in Italy for Indian students, MBBS in Nepal for Indian students, MBBS in Bangladesh for Indian students, MBBS in Barbados for Indian students, MBBS in Kyrgyzstan for Indian students, MBBS in Tajikistan for Indian students, study in Germany for Indian students, Ausbildung in Germany for Indians, study in Cyprus for Indian students, study in France for Indian students, study in UAE for Indian students, study in Mauritius for Indian students, study in Singapore for Indian students, study in UK for Indian students, study in USA for Indian students, study in Canada for Indian students, study in Australia for Indian students, study in New Zealand for Indian students, study in Denmark for Indian students, study in Finland for Indian students"
      />
      {/* Hero Section */}
      <Hero />

      {/* Services Showcase */}
      <ServicesShowcase />


      {/* Testimonials */}
      <Testimonials />


      {/* Why Choose Us */}
      <section
        id="why-choose-us"
        className="py-16 sm:py-24 bg-white scroll-mt-20"
      >
        <div className="container mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl sm:text-4xl font-bold text-brand-dark mb-4 sm:mb-6">
              Why Choose <br />
              Capton Visa Point?
            </h2>
            <div className="space-y-4 sm:space-y-6">
              {[
                {
                  title: "Direct University Tie-ups",
                  desc: "No middle-men. Direct admissions to top universities.",
                },
                {
                  title: "100% Transparent Process",
                  desc: "No hidden charges. You know exactly what you pay for.",
                },
                {
                  title: "End-to-End Support",
                  desc: "From counselling to airport pickup, we are with you.",
                },
                {
                  title: "Certified Counsellors",
                  desc: "Guidance from experts with deep industry knowledge.",
                },
              ].map((item, id) => (
                <div key={id} className="flex gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <FiCheckCircle size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">
                      {item.title}
                    </h4>
                    <p className="text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="h-[300px] sm:h-full bg-bg-light rounded-2xl sm:rounded-[3rem] p-6 sm:p-8 md:p-12 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              alt="Happy Team"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white">
                <p className="text-2xl sm:text-3xl font-bold mb-2">10+ Years</p>
                <p className="opacity-90 text-sm sm:text-base">
                  Of excellence in education consultancy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Lead Form Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-brand-blue rounded-2xl sm:rounded-[3rem] p-5 sm:p-8 md:p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-white/10 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2"></div>

            <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center relative z-10">
              <div className="text-white space-y-4 sm:space-y-6 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
                  Ready to take the leap?
                </h2>
                <p className="text-blue-100 text-sm sm:text-lg max-w-md mx-auto lg:mx-0">
                  Get your profile evaluated for free. Fill out the form and our
                  experts will contact you within 24 hours.
                </p>
                <ul className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 inline-block lg:block">
                  <li className="flex items-center gap-3 justify-center lg:justify-start">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                      1
                    </div>
                    <span className="text-sm sm:text-base">
                      Fill the details
                    </span>
                  </li>
                  <li className="flex items-center gap-3 justify-center lg:justify-start">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                      2
                    </div>
                    <span className="text-sm sm:text-base">
                      Get Expert Call
                    </span>
                  </li>
                  <li className="flex items-center gap-3 justify-center lg:justify-start">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center text-sm">
                      3
                    </div>
                    <span className="text-sm sm:text-base">
                      Start Application
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <InquiryForm
                  title="Book Free Counselling"
                  subtitle="Start your international journey today"
                  formLabel="Homepage — Book Free Counselling"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Popup */}
      <InquiryPopup
        isOpen={showInquiry}
        onClose={() => setShowInquiry(false)}
      />
    </div>
  );
};

export default Home;
