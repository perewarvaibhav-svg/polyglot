'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

type ReviewEntry = { name: string; course: string; rating: number; review: string; date: string };

const testimonials = [
  { quote: "My favorite language academy. I cleared my IELTS with a 7.5 band score in just 6 weeks!", author: "Alex", role: "IELTS Candidate", color: "bg-blue-50 border-blue-200 text-blue-900", textColor: "text-blue-700" },
  { quote: "The hybrid Japanese classes are incredibly engaging. The interactive dashboard keeps me motivated.", author: "Dan", role: "Software Engineer", color: "bg-emerald-50 border-emerald-200 text-emerald-900", textColor: "text-emerald-700" },
  { quote: "I can finally speak conversational French with confidence. The native speaker cafés are a game-changer.", author: "Stephanie", role: "Marketing Lead", color: "bg-amber-50 border-amber-200 text-amber-900", textColor: "text-amber-700" },
  { quote: "Polyglot Academy's teachers are extremely patient and structure lessons around real-life scenarios.", author: "Marie", role: "Study Abroad Student", color: "bg-indigo-50 border-indigo-200 text-indigo-900", textColor: "text-indigo-700" },
  { quote: "I went from absolute zero to speaking basic Spanish in 3 months. Highly recommended!", author: "Andre", role: "UX Designer", color: "bg-rose-50 border-rose-200 text-rose-900", textColor: "text-rose-700" },
  { quote: "Best decision I made for my career. Being bilingual has opened so many new doors for me!", author: "Pete", role: "Sales Director", color: "bg-[#0931A7] border-[#0931A7] text-white", textColor: "text-white/80" },
  { quote: "Patient tutoring, amazing student community, and flexible hybrid schedules. 10/10 stars!", author: "Marina", role: "HR Specialist", color: "bg-emerald-50 border-emerald-200 text-emerald-900", textColor: "text-emerald-700" },
  { quote: "My kids love the Polyglot Kids program! The visual storytelling format works wonders.", author: "Olivia", role: "Parent", color: "bg-amber-50 border-amber-200 text-amber-900", textColor: "text-amber-700" },
  { quote: "Excellent curriculum that focuses on speaking confidence rather than just memorizing rules.", author: "Raj", role: "Analyst", color: "bg-indigo-50 border-indigo-200 text-indigo-900", textColor: "text-indigo-700" },
];

const faqData = [
  { q: "What courses does Polyglot Academy offer?", a: "We offer Spoken English, IELTS/PTE/TOEFL/CELPIP/Duolingo preparation, Indian & foreign language courses, soft skills training, and handwriting improvement programs for all age groups." },
  { q: "Are classes available online or only offline?", a: "We offer both! You can attend in-person classes at our institute or join our flexible online and hybrid sessions from anywhere in the world." },
  { q: "How long does it take to complete a course?", a: "Course duration varies by program. Spoken English courses typically run 2–3 months, while IELTS preparation takes 4–6 weeks of focused coaching. We also offer fast-track and extended options." },
  { q: "Is there a free trial or consultation available?", a: "Yes! We offer a free 15-minute consultation with our academic advisors to assess your goals and recommend the ideal learning pathway for you." },
  { q: "What is the fee structure?", a: "Fees vary by course and duration. Please enquire directly for our current pricing, batch schedules, and any available scholarships or installment options." },
  { q: "Do you provide a certificate upon completion?", a: "Yes, all learners who complete their program receive a certificate of completion from Polyglot Academy, recognized across our partner brands." },
];

export default function PolyglotAcademy() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let animationFrameId: number;

    const checkTime = () => {
      if (video.duration) {
        const timeRemaining = video.duration - video.currentTime;
        if (video.currentTime <= 0.5) {
          video.style.opacity = (video.currentTime / 0.5).toString();
        } else if (timeRemaining <= 0.5 && timeRemaining > 0) {
          video.style.opacity = (timeRemaining / 0.5).toString();
        } else {
          video.style.opacity = '1';
        }
      }
      animationFrameId = requestAnimationFrame(checkTime);
    };

    const handlePlay = () => { animationFrameId = requestAnimationFrame(checkTime); };
    const handleEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch((e: unknown) => console.error("Video play failed:", e));
      }, 100);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);
    video.play().catch((e: unknown) => console.error("Autoplay prevented:", e));

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);



  return (
    <div className="relative w-full bg-white text-black font-inter min-h-screen">

      {/* Fixed Background Video */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video ref={videoRef} src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4" muted playsInline className="w-full h-full object-cover opacity-0 transition-opacity" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/95 pointer-events-none" />
      </div>

      <div className="relative z-10 w-full flex flex-col">

        {/* ── NAVBAR ── */}
        <div className="w-full sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-3">
            <Link href="#" className="flex items-center shrink-0">
              <img src="https://ik.imagekit.io/dypkhqxip/Polyglot%20logo%20new%20(1).png" alt="Polyglot Academy Logo" style={{ width: '180px', height: 'auto' }} className="object-contain block" />
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link href="#" className="text-black hover:text-[#0931A7] transition-colors">Home</Link>
              <Link href="#about" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">About</Link>
              <Link href="#curriculum" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">Curriculum</Link>
              <Link href="#courses" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">Courses</Link>
              <Link href="#testimonials" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">Testimonials</Link>
              <Link href="#faq" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">FAQ</Link>
              <Link href="#reach-us" className="text-[#6F6F6F] hover:text-[#0931A7] transition-colors">Reach Us</Link>
            </div>
            <Link href="#consultation" className="shrink-0 rounded-full px-6 py-2.5 text-sm bg-[#0931A7] text-white hover:bg-[#072889] transition-colors font-medium shadow-md">
              Enquire Now
            </Link>
          </div>
        </div>

        {/* ── HERO ── */}
        <main className="w-full flex flex-col items-center justify-center text-center px-6 min-h-[88vh] py-24">
          <p className="text-xs font-bold tracking-widest text-[#0931A7] uppercase mb-6 animate-fade-rise">A Complete Language Academy</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl max-w-5xl font-normal font-instrument animate-fade-rise text-black" style={{ lineHeight: '1.1', letterSpacing: '-1.5px' }}>
            Speak Better. Communicate <span className="text-[#0931A7] italic">Smarter.</span><br />
            Score Higher. Write <span className="text-[#0931A7] italic">Beautifully.</span>
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mt-8 leading-relaxed text-[#555] font-medium animate-fade-rise-delay">
            A complete academy for language learning, career-focused communication, soft skills, international exam preparation, and handwriting excellence — helping learners speak with confidence, present themselves professionally, and grow globally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-12 animate-fade-rise-delay-2">
            <Link href="#consultation" className="rounded-full px-8 py-4 text-sm bg-[#0931A7] text-white hover:bg-[#072889] transition-all font-medium shadow-lg hover:-translate-y-0.5">
              Book a free consultation
            </Link>
            <Link href="#courses" className="rounded-full px-8 py-4 text-sm bg-white border border-neutral-200 text-black hover:border-[#0931A7] hover:text-[#0931A7] transition-all font-medium shadow-sm hover:-translate-y-0.5">
              Explore programs
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-24 pt-12 border-t border-black/10 w-full max-w-5xl animate-fade-rise-delay-2">
            {[{ val: '15+', label: 'Languages' }, { val: '20+', label: 'Skill Programs' }, { val: '10k+', label: 'Learners Trained' }, { val: '98%', label: 'Satisfaction' }].map((s) => (
              <div key={s.label} className="flex flex-col items-center">
                <span className="text-4xl font-instrument text-black">{s.val}</span>
                <span className="text-xs font-medium text-[#6F6F6F] mt-2 uppercase tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>
        </main>

        {/* ── BRANDS ── */}
        <section className="w-full bg-white/80 backdrop-blur-xl py-14 px-6 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-8">Our Brands</p>
            <div className="flex flex-nowrap items-center justify-center gap-10 md:gap-16 overflow-x-auto pb-2">
              {[
                { src: "https://ik.imagekit.io/dypkhqxip/Polyglot%20logo%20new%20(1).png", alt: "Polyglot Academy" },
                { src: "https://ik.imagekit.io/dypkhqxip/WhatsApp_Image_2026-05-22_at_16.50.47-removebg-preview.png?updatedAt=1779609492931", alt: "Shraddha Spoken English" },
                { src: "https://ik.imagekit.io/dypkhqxip/fliredlix?updatedAt=1780134353885", alt: "The FLI" },
                { src: "https://ik.imagekit.io/dypkhqxip/Shraddha_Institute_Logo-handwriting%201%20(2)%20(1).png", alt: "Shraddha Handwriting" },
              ].map((brand) => (
                <div key={brand.alt} className="shrink-0 transition-transform duration-300 hover:scale-105">
                  <img src={brand.src} alt={brand.alt} className="h-16 md:h-20 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MISSION & VISION ── */}
        <section id="about" className="w-full bg-neutral-50/80 backdrop-blur-xl py-24 px-6 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Who We Are</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black">Mission &amp; Vision</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="group flex flex-col gap-6 p-10 rounded-3xl bg-white border border-neutral-200 shadow-xl shadow-black/5 hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-xl bg-[#0931A7]/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">🎯</div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Purpose &amp; Action</span>
                <h3 className="text-3xl font-instrument text-black">Our Mission</h3>
                <p className="text-[#555] leading-relaxed text-base font-medium">
                  To provide simple, effective, and purpose-based language training that helps every learner speak confidently, grow professionally, and connect with the world.
                </p>
              </div>
              <div className="group flex flex-col gap-6 p-10 rounded-3xl bg-amber-50 border border-amber-200/60 shadow-xl shadow-amber-900/5 hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-xl bg-[#c27613]/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">👁️</div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#c27613]">Aspiration &amp; Future</span>
                <h3 className="text-3xl font-instrument text-black">Our Vision</h3>
                <p className="text-[#555] leading-relaxed text-base font-medium">
                  To build confident communicators who can succeed in study, career, travel, business, and global life through language, soft skills, and clear expression.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── ECOSYSTEM ── */}
        <section id="curriculum" className="w-full bg-[#0931A7] py-24 px-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.06),transparent_60%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Our Learning Wings</span>
              <h2 className="mt-4 text-4xl md:text-5xl font-instrument">The Polyglot Ecosystem</h2>
              <p className="mt-4 text-base text-white/75 font-medium">Four specialized wings to build language fluency, professional communication, global exam readiness, and creative handwriting skills.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "🌍", title: "Language Learning Hub", cta: "Explore Languages", desc: "Learn Indian and foreign languages through simple, practical, and purpose-based training for study, career, travel, immigration, and business." },
                { icon: "🗣️", title: "Communication & Soft Skills Studio", cta: "Build your Career", desc: "Improve spoken English, fluency, pronunciation, grammar, interview skills, and presentation skills for students, professionals, and job seekers." },
                { icon: "🎓", title: "Global Exam Prep Centre", cta: "Start Test Prep", desc: "Prepare for IELTS, PTE, TOEFL, CELPIP, and Duolingo with focused coaching, mock tests, and score-oriented strategies for study abroad and immigration." },
                { icon: "✍️", title: "Handwriting & Creative Writing Academy", cta: "Improve Handwriting", desc: "Develop neat, beautiful, and impressive handwriting through Cursive, Print, Lucida, Calligraphy, and decorative writing courses for all ages." },
              ].map((wing, i) => (
                <div key={i} className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/25 transition-all shadow-xl flex flex-col hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">{wing.icon}</div>
                  <h3 className="text-xl font-instrument text-white mb-3 group-hover:text-amber-300 transition-colors">{wing.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed font-medium flex-grow">{wing.desc}</p>
                  <div className="mt-8 flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider cursor-pointer">
                    {wing.cta} <span className="transition-transform group-hover:translate-x-1 inline-block">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT POLYGLOT OFFERS (Curriculum Cards) ── */}
        <section id="courses" className="w-full bg-amber-50/40 py-24 px-6 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Specialized Curriculums</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black">What Polyglot <span className="text-[#0931A7] underline decoration-[#0931A7] decoration-2 underline-offset-8">Offers</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  brand: "Polyglot Academy",
                  title: "Indian & Foreign Languages",
                  img: "/languages-illustration.png",
                  desc: "Learn Hindi, Sanskrit, French, German, Japanese, Arabic, Spanish, and more through structured, practical, and purpose-driven language programs for all levels.",
                },
                {
                  brand: "Shraddha Spoken English Institute",
                  title: "Spoken English",
                  img: "https://ik.imagekit.io/dypkhqxip/Ideological%20difference-cuate.svg",
                  desc: "Master fluent communication, accent training, public speaking confidence, and vocabulary development with native-speaker café sessions.",
                },
                {
                  brand: "The FLI",
                  title: "IELTS Preparation",
                  img: "https://ik.imagekit.io/dypkhqxip/Study%20abroad-pana.svg",
                  desc: "Excel in all four sections of the IELTS academic and general exams with verified mock tests, essay reviews, and direct expert training.",
                },
                {
                  brand: "Shraddha Handwriting",
                  title: "Handwriting Improvement",
                  img: "https://ik.imagekit.io/dypkhqxip/Hand%20holding%20pen-amico.svg",
                  desc: "Enhance script neatness, calligraphy styling, pen stroke accuracy, and writing speed under targeted guidance for all age groups.",
                },
              ].map((card) => (
                <div key={card.title} className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                  <div>
                    <div className="relative mb-6 flex h-48 w-full items-center justify-center rounded-2xl bg-neutral-50 overflow-hidden border border-neutral-100">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="h-full w-auto max-h-44 object-contain group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://ik.imagekit.io/dypkhqxip/Study%20abroad-pana.svg'; }}
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#c27613]">{card.brand}</span>
                    <h3 className="mt-1.5 text-xl font-instrument text-neutral-900">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 font-medium">{card.desc}</p>
                  </div>
                  <Link href="#consultation" className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-[#0931A7] px-4 py-3 text-sm font-medium text-white hover:bg-[#072889] transition-colors">
                    Enquire Course
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" className="w-full bg-neutral-50/50 py-24 border-t border-neutral-100 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Success Stories</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black">What Our Students Say</h2>
            <p className="mt-3 text-neutral-500 text-base font-medium max-w-xl mx-auto">
              Real feedback from learners who achieved fluency, built confidence, and prepared for global exams.
            </p>
          </div>

          {/* Infinite Scrolling Marquee Container */}
          <div className="relative w-full flex flex-col gap-8 select-none pointer-events-auto">
            {/* Left & Right gradient fade overlay */}
            <div className="absolute inset-y-0 left-0 w-16 md:w-36 bg-gradient-to-r from-white via-white/50 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-36 bg-gradient-to-l from-white via-white/50 to-transparent z-10 pointer-events-none" />

            {/* Row 1 (scrolls left) */}
            <div className="flex overflow-hidden hover-pause py-2">
              <div className="flex shrink-0 gap-6 animate-marquee px-3">
                {testimonials.filter((_, i) => i % 2 === 0).map((t, i) => (
                  <TestimonialCard key={`r1-${i}`} testimonial={t} />
                ))}
              </div>
              <div className="flex shrink-0 gap-6 animate-marquee px-3" aria-hidden="true">
                {testimonials.filter((_, i) => i % 2 === 0).map((t, i) => (
                  <TestimonialCard key={`r1-dup-${i}`} testimonial={t} />
                ))}
              </div>
            </div>

            {/* Row 2 (scrolls right) */}
            <div className="flex overflow-hidden hover-pause py-2">
              <div className="flex shrink-0 gap-6 animate-marquee-reverse px-3">
                {testimonials.filter((_, i) => i % 2 !== 0).map((t, i) => (
                  <TestimonialCard key={`r2-${i}`} testimonial={t} />
                ))}
              </div>
              <div className="flex shrink-0 gap-6 animate-marquee-reverse px-3" aria-hidden="true">
                {testimonials.filter((_, i) => i % 2 !== 0).map((t, i) => (
                  <TestimonialCard key={`r2-dup-${i}`} testimonial={t} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── LEAVE A REVIEW ── */}
        <LeaveReviewSection />

        {/* ── CONSULTATION CTA BANNER ── */}
        <section id="consultation" className="w-full bg-neutral-50/80 py-16 px-6 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0931A7] to-[#072889] p-10 md:p-14 shadow-2xl shadow-[#0931A7]/20">
              <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/5 blur-3xl pointer-events-none" />
              <div className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-instrument text-white">Ready to accelerate your language learning?</h3>
                  <p className="mt-2 text-sm text-white/75 max-w-xl font-medium">Book a free 15-minute consultation with our academic advisors to find the perfect learning pathway for your goals.</p>
                </div>
                <a href="mailto:admissions@polyglot.academy" className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-sm font-medium text-[#0931A7] shadow-lg hover:bg-neutral-100 hover:scale-[1.02] transition-all">
                  Book a free consultation
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── REACH US (CONTACT & LOCATION) ── */}
        <section id="reach-us" className="w-full bg-amber-50/20 py-24 px-6 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Find Us</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black font-normal">Reach Us &amp; Location</h2>
              <p className="mt-3 text-[#6F6F6F] text-base font-medium max-w-xl mx-auto">
                Have questions or want to visit? Get in touch with our team or drop by our language center.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Contact Details (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {[
                  {
                    icon: "📍",
                    title: "Our Address",
                    detail: "Shraddha Spoken English Institute & Polyglot Academy, 40-180, Jawahar Nagar Colony, ECIL Extension",
                    color: "bg-white border-neutral-200"
                  },
                  {
                    icon: "📞",
                    title: "Phone & WhatsApp",
                    detail: "+91 98765 43210 (WhatsApp: +91 98765 43210)",
                    color: "bg-white border-neutral-200"
                  },
                  {
                    icon: "✉️",
                    title: "Email Support",
                    detail: "admissions@polyglot.academy",
                    color: "bg-white border-neutral-200"
                  },
                  {
                    icon: "🕒",
                    title: "Working Hours",
                    detail: "Monday – Saturday: 9:00 AM – 7:30 PM | Sunday: Closed",
                    color: "bg-amber-50/50 border-amber-200/50"
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`group flex items-start gap-4 p-6 rounded-3xl border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${item.color}`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#0931A7]/5 text-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#6F6F6F] mb-1">{item.title}</h4>
                      <p className="text-sm sm:text-base text-neutral-800 font-semibold leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Map Card (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-white p-2 shadow-sm min-h-[350px] overflow-hidden flex flex-col">
                <div className="w-full h-full flex-1 rounded-2xl overflow-hidden min-h-[320px]">
                  {/* OpenStreetMap embed with exact pin at Jawahar Nagar Colony, ECIL Extension, Hyderabad */}
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=78.5701%2C17.4634%2C78.5821%2C17.4714&layer=mapnik&marker=17.4674%2C78.5761"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '320px' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                    title="Shraddha Spoken English Institute & Polyglot Academy location"
                  />
                </div>
                <div className="flex items-center justify-between px-3 py-2">
                  <p className="text-[11px] text-neutral-400 font-medium">📍 Jawahar Nagar Colony, ECIL Extension, Hyderabad</p>
                  <a
                    href="https://www.openstreetmap.org/?mlat=17.4674&mlon=78.5761#map=17/17.4674/78.5761"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#0931A7] font-semibold hover:underline shrink-0"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="w-full bg-white py-24 px-6 border-t border-neutral-100">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Got Questions?</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black">Frequently Asked Questions</h2>
            </div>
            <div className="flex flex-col divide-y divide-neutral-100">
              {faqData.map((item, i) => (
                <div key={i} className="py-5">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex justify-between items-center text-left gap-4 group"
                  >
                    <span className="text-base font-medium text-neutral-900 group-hover:text-[#0931A7] transition-colors">{item.q}</span>
                    <span className={`shrink-0 w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 transition-all ${openFaq === i ? 'bg-[#0931A7] text-white border-[#0931A7] rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-medium pr-12">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUST & ACCREDITATIONS (PARTNERS) ── */}
        <section className="w-full bg-white py-16 border-t border-neutral-100">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-8">Accredited Prep Partner &amp; Affiliations</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:opacity-95 transition-opacity duration-300">
              {[
                { name: "British Council", text: "BRITISH COUNCIL" },
                { name: "IDP IELTS", text: "idp | IELTS" },
                { name: "Cambridge English", text: "CAMBRIDGE" },
                { name: "PTE Academic", text: "Pearson | PTE Academic" },
                { name: "TOEFL / ETS", text: "ETS | TOEFL" }
              ].map((p, idx) => (
                <div key={idx} className="flex flex-col items-center shrink-0 px-4">
                  <span className="text-xl md:text-2xl font-bold font-instrument tracking-tight text-black">{p.text}</span>
                  <span className="text-[9px] uppercase tracking-widest text-[#0931A7] font-bold mt-1">Authorized Partner</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="w-full bg-neutral-950 text-white py-16 px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand Logo & Tagline */}
            <div className="flex flex-col items-start gap-3">
              <img src="https://ik.imagekit.io/dypkhqxip/Polyglot%20logo%20new%20(1).png" alt="Polyglot Academy" style={{ width: '150px', height: 'auto', filter: 'brightness(0) invert(1)' }} />
              <p className="text-xs text-neutral-400 font-medium mt-1">Indian & Foreign Languages Institute</p>
              <p className="text-xs text-neutral-500 mt-2">© 2025 Polyglot Academy. All rights reserved.</p>
              <p className="text-[10px] text-neutral-600 mt-1">Built and Maintained by Studio Redlix</p>
              {/* Social Accounts Redirects */}
              <div className="flex items-center gap-3 mt-3">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#0931A7] hover:scale-105 flex items-center justify-center transition-all border border-white/10" title="Facebook">
                  <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#0931A7] hover:scale-105 flex items-center justify-center transition-all border border-white/10" title="Instagram">
                  <svg className="w-3.5 h-3.5 stroke-current text-white fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#0931A7] hover:scale-105 flex items-center justify-center transition-all border border-white/10" title="YouTube">
                  <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.002 3.002 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.555a3.002 3.002 0 0 0 2.108-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#0931A7] hover:scale-105 flex items-center justify-center transition-all border border-white/10" title="LinkedIn">
                  <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-600 hover:scale-105 flex items-center justify-center transition-all border border-white/10" title="WhatsApp">
                  <svg className="w-3.5 h-3.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.498 1.45 5.419 1.451 5.58 0 10.121-4.52 10.124-10.103.002-2.705-1.05-5.248-2.962-7.161C17.317 1.43 14.78 0.38 12.008 0.38c-5.584 0-10.125 4.52-10.128 10.104-.001 1.897.498 3.754 1.445 5.378L2.348 21.6l5.77-1.514zM17.15 14.54c-.28-.14-1.65-.81-1.91-.9-.26-.09-.45-.14-.64.14-.19.28-.73.9-.9 1.1-.17.19-.34.21-.62.07-1.16-.58-1.92-1.02-2.69-2.33-.2-.34.2-.32.57-1.06.06-.12.03-.22-.01-.32-.05-.09-.45-1.08-.62-1.49-.17-.4-.36-.34-.49-.35-.12 0-.27-.01-.42-.01-.15 0-.39.06-.6.28-.21.22-.8.78-.8 1.9 0 1.12.82 2.2 1.05 2.45.09.12 2.37 3.61 5.72 5.06.8.35 1.43.56 1.92.71.8.25 1.52.22 2.08.13.63-.09 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Our Brands Column */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0931A7] mb-2">Our Brands</h4>
              <Link href="#courses" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Spoken English Institute</Link>
              <Link href="#courses" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">The FLI (IELTS &amp; Prep)</Link>
              <Link href="#courses" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Shraddha Handwriting Academy</Link>
            </div>

            {/* Navigation Column */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0931A7] mb-2">Navigation</h4>
              <Link href="#about" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">About Us</Link>
              <Link href="#curriculum" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Our Ecosystem</Link>
              <Link href="#reach-us" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Our Partners</Link>
              <Link href="#testimonials" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Student Testimonials</Link>
              <Link href="#faq" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">FAQ</Link>
            </div>

            {/* Admissions Column */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#0931A7] mb-2">Admissions</h4>
              <Link href="#courses" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Specialized Courses</Link>
              <Link href="#consultation" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Book a Consultation</Link>
              <Link href="#reach-us" className="text-xs text-neutral-400 hover:text-white transition-colors font-medium">Institute Location</Link>
            </div>
          </div>
        </footer>


      </div>
    </div>
  );
}

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          className={`text-2xl transition-transform hover:scale-110 ${
            s <= (hovered || value) ? 'text-amber-400' : 'text-neutral-300'
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  const isDark = testimonial.color.includes('#0931A7');
  return (
    <div
      className={`w-[300px] sm:w-[350px] md:w-[400px] shrink-0 rounded-3xl border-2 p-8 flex flex-col justify-between transition-all duration-350 hover:-translate-y-1.5 hover:scale-[1.02] ${testimonial.color}`}
      style={{
        boxShadow: isDark ? '0 10px 30px -10px rgba(9,49,167,0.3)' : '0 10px 30px -10px rgba(0,0,0,0.05)',
      }}
    >
      <div>
        <div className="text-4xl opacity-30 font-instrument leading-none mb-3">&ldquo;</div>
        <p className={`text-base sm:text-lg font-instrument leading-relaxed mb-6 ${
          isDark ? 'text-white' : 'text-neutral-800'
        }`}>
          {testimonial.quote}
        </p>
      </div>
      
      <div className="flex items-center gap-3 pt-4 border-t border-black/5 dark:border-white/5">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
          isDark ? 'bg-white/20 text-white' : 'bg-[#0931A7]/10 text-[#0931A7]'
        }`}>
          {testimonial.author[0]}
        </div>
        <div className="overflow-hidden">
          <p className={`text-sm font-bold truncate ${isDark ? 'text-white' : 'text-neutral-900'}`}>{testimonial.author}</p>
          <p className={`text-xs mt-0.5 truncate ${testimonial.textColor}`}>{testimonial.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5 shrink-0">
          {[1, 2, 3, 4, 5].map((s) => (
            <span key={s} className={isDark ? 'text-amber-300' : 'text-amber-400'}>★</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function LeaveReviewSection() {
  const [form, setForm] = useState({ name: '', course: '', rating: 0, review: '' });
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState<ReviewEntry[]>([
    { name: 'Priya S.', course: 'Spoken English', rating: 5, review: 'An incredible experience! The teachers are so patient and the lessons are very practical.', date: 'May 2026' },
    { name: 'Arjun M.', course: 'IELTS Preparation', rating: 5, review: 'Got a 7.5 band on my first attempt. The mock tests and feedback sessions were gold!', date: 'April 2026' },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.review || form.rating === 0) return;
    const newReview: ReviewEntry = {
      ...form,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    };
    setReviews(prev => [newReview, ...prev]);
    setForm({ name: '', course: '', rating: 0, review: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="leave-review" className="w-full bg-white py-24 px-6 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0931A7]">Your Voice Matters</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-instrument text-black">Share Your Experience</h2>
          <p className="mt-3 text-neutral-500 text-base font-medium max-w-xl mx-auto">Taken a course with us? Tell the world what you learned and how we helped you grow.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Form */}
          <div className="bg-neutral-50 rounded-3xl border border-neutral-200 p-8 shadow-sm">
            <h3 className="text-xl font-instrument text-black mb-6">Write a Review</h3>
            {submitted && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4 text-sm font-medium text-emerald-800">
                <span className="text-lg">✅</span> Thank you! Your review has been posted.
              </div>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Priya S."
                    required
                    className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:border-[#0931A7] focus:ring-2 focus:ring-[#0931A7]/20 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Course Taken</label>
                  <select
                    value={form.course}
                    onChange={e => setForm(f => ({ ...f, course: e.target.value }))}
                    required
                    className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-900 focus:border-[#0931A7] focus:ring-2 focus:ring-[#0931A7]/20 outline-none transition-all"
                  >
                    <option value="">Select a course...</option>
                    <option>Spoken English</option>
                    <option>IELTS Preparation</option>
                    <option>PTE / TOEFL / Duolingo</option>
                    <option>Handwriting Improvement</option>
                    <option>Foreign Language</option>
                    <option>Soft Skills</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Your Rating</label>
                <StarRating value={form.rating} onChange={v => setForm(f => ({ ...f, rating: v }))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">Your Review</label>
                <textarea
                  value={form.review}
                  onChange={e => setForm(f => ({ ...f, review: e.target.value }))}
                  rows={4}
                  placeholder="Tell us about your experience..."
                  required
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:border-[#0931A7] focus:ring-2 focus:ring-[#0931A7]/20 outline-none transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#0931A7] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#072889] transition-colors shadow-md hover:shadow-lg"
              >
                Submit Review
              </button>
            </form>
          </div>

          {/* Reviews list */}
          <div className="flex flex-col gap-5 max-h-[580px] overflow-y-auto pr-1">
            {reviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0931A7]/10 flex items-center justify-center text-sm font-bold text-[#0931A7]">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900">{r.name}</p>
                      <p className="text-xs text-neutral-400 font-medium">{r.course} · {r.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 shrink-0">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={s <= r.rating ? 'text-amber-400 text-sm' : 'text-neutral-200 text-sm'}>★</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">{r.review}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
