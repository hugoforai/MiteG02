import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as Accordion from '@radix-ui/react-accordion';
import { Instagram, Facebook, Phone, MapPin, ChevronDown, CreditCard, Smartphone, DollarSign, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import beforeImage1 from '../imports/ChatGPT_Image_May_11__2026__10_14_02_PM.png';
import afterImage1 from '../imports/ChatGPT_Image_May_11__2026__10_14_07_PM.png';
import browLaminationBefore from '../imports/Brow_lamination_Antes.png';
import browLaminationAfter from '../imports/Brow_lamination_Depois.png';
import hidralipsBefore from '../imports/hidralips_antes.png';
import hidralipsAfter from '../imports/hidralips_depois.png';
import limpezaPeleBefore from '../imports/limpeza_de_pele_antes.png';
import limpezaPeleAfter from '../imports/limpeza_de_pele_depois.png';

gsap.registerPlugin(ScrollTrigger);

/* ── Favicon SVG: the geometric "M" emblem from the MiTé logo ─────────────── */
const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <polyline
    points="2,30 2,5 16,20 30,5 30,30"
    fill="none"
    stroke="%238B7355"
    stroke-width="3.5"
    stroke-linejoin="miter"
    stroke-linecap="square"
  />
</svg>`;

const FAVICON_URL = `data:image/svg+xml,${FAVICON_SVG}`;

function injectFavicon() {
  document.title = 'MiTé – Micropigmentação & Estética Facial';
  let link = document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/svg+xml';
  link.href = FAVICON_URL;
}

/* ── Browser-tab mockup ────────────────────────────────────────────────────── */
function BrowserTabBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* OS window chrome */}
      <div
        className="flex items-center gap-0 select-none"
        style={{ background: '#EDEDEC', borderBottom: '1px solid #D1D0CE' }}
      >
        {/* macOS traffic lights */}
        <div className="flex items-center gap-[6px] px-4 py-[10px]">
          <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
        </div>

        {/* tab strip */}
        <div className="flex items-end flex-1 overflow-hidden pt-2 pl-2">
          {/* active tab */}
          <div
            className="flex items-center gap-2 px-4 h-[34px] rounded-t-lg relative"
            style={{ background: '#FAFAF9', minWidth: 0, maxWidth: 260, border: '1px solid #D1D0CE', borderBottom: 'none' }}
          >
            {/* favicon */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" className="flex-shrink-0">
              <polyline
                points="2,30 2,5 16,20 30,5 30,30"
                fill="none"
                stroke="#8B7355"
                strokeWidth="3.5"
                strokeLinejoin="miter"
                strokeLinecap="square"
              />
            </svg>
            <span
              className="truncate"
              style={{ fontSize: '12px', color: '#1C1C1C', fontFamily: 'system-ui, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden' }}
            >
              MiTé – Micropigmentação &amp; Estética Facial
            </span>
            <button
              onClick={() => setDismissed(true)}
              className="ml-1 flex-shrink-0 rounded-full hover:bg-black/10 p-[2px] transition-colors"
              aria-label="Fechar pré-visualização"
            >
              <X size={11} color="#666" />
            </button>
          </div>
          {/* new-tab ghost */}
          <div className="w-8 h-[30px] flex items-center justify-center opacity-40" style={{ fontSize: '18px', color: '#555', lineHeight: 1 }}>+</div>
        </div>

        {/* dismiss hint */}
        <span
          className="px-4 text-[10px] hidden sm:block"
          style={{ color: '#999', fontFamily: 'system-ui, sans-serif', whiteSpace: 'nowrap' }}
        >
          Pré-visualização de favicon
        </span>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [openFaq, setOpenFaq] = useState<string>('');
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => { injectFavicon(); }, []);

  const faqs = [
    {
      id: 'faq-1',
      question: 'O que é a Micropigmentação?',
      answer: 'A micropigmentação é uma técnica de maquiagem semi-permanente que implanta pigmentos na camada superficial da pele, criando efeitos naturais e duradouros em sobrancelhas, lábios e outras áreas.'
    },
    {
      id: 'faq-2',
      question: 'O procedimento dói?',
      answer: 'O desconforto é mínimo. Utilizamos anestésicos tópicos de alta qualidade para garantir o seu conforto durante todo o procedimento. A maioria das clientes descreve a sensação como leve pressão.'
    },
    {
      id: 'faq-3',
      question: 'Quanto tempo demora o procedimento?',
      answer: 'Dependendo do serviço, o procedimento pode demorar entre 1h30 a 3 horas, incluindo consulta, desenho personalizado, aplicação do anestésico e execução da técnica.'
    },
    {
      id: 'faq-4',
      question: 'Quanto tempo demora a recuperação?',
      answer: 'A recuperação inicial leva entre 7 a 10 dias. Durante este período, poderá notar alguma vermelhidão e descamação leve, que são completamente normais. O resultado final estabiliza em 4 a 6 semanas.'
    }
  ];

  const services = [
    {
      category: 'Sobrancelhas',
      items: [
        'Nanoblading',
        'Microblading',
        'Protocolo Recover Brows',
        'Design Reconstrutivo',
        'Brow Lamination',
        'Lash Lifting'
      ]
    },
    {
      category: 'Lábios',
      items: [
        'Hidralips',
        'Micropigmentação Labial'
      ]
    },
    {
      category: 'Pele',
      items: [
        'Limpeza de Pele Profunda'
      ]
    }
  ];

  const pricing = [
    { service: 'Nanoblading', price: '280€' },
    { service: 'Microblading', price: '200€' },
    { service: 'Protocolo Recover Brows', price: '700€' },
    { service: 'Design Reconstrutivo', price: '25€' },
    { service: 'Brow Lamination', price: '25€' },
    { service: 'Lash Lifting', price: '30€' },
    { service: 'Hidralips', price: '50€' },
    { service: 'Micropigmentação Labial', price: '60€' },
    { service: 'Limpeza de Pele Profunda', price: '50€' }
  ];

  const beforeAfterGallery = [
    {
      title: 'Lash Lifting',
      before: beforeImage1,
      after: afterImage1
    },
    {
      title: 'Brow Lamination',
      before: browLaminationBefore,
      after: browLaminationAfter
    },
    {
      title: 'Hidralips',
      before: hidralipsBefore,
      after: hidralipsAfter
    },
    {
      title: 'Limpeza de Pele Profunda',
      before: limpezaPeleBefore,
      after: limpezaPeleAfter
    }
  ];

  useEffect(() => {
    if (!sectionRef.current || !cardsContainerRef.current) return;

    const cards = gsap.utils.toArray('.card-duplo') as HTMLElement[];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        snap: {
          snapTo: 1 / (cards.length - 1),
          duration: 0.3,
          ease: 'power1.inOut'
        },
        end: () => `+=${cardsContainerRef.current!.offsetWidth}`
      }
    });

    tl.to(cards, {
      xPercent: -100 * (cards.length - 1),
      ease: 'none'
    });

    cards.forEach((card, index) => {
      gsap.to(card, {
        scale: 1.05,
        scrollTrigger: {
          trigger: card,
          containerAnimation: tl,
          start: 'left center',
          end: 'right center',
          scrub: true,
          toggleActions: 'play reverse play reverse'
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <BrowserTabBar />
      {/* Hero Section */}
      <motion.section
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1749137315928-bc96451fa4c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)',
            filter: 'brightness(0.85)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        >
          <h1 className="mb-4" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.02em',
            lineHeight: 1.2
          }}>
            Bem-vinda
          </h1>
          <h2 className="mb-12" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(3.5rem, 10vw, 7rem)',
            fontWeight: 600,
            color: '#E8D5C4',
            letterSpacing: '0.05em',
            lineHeight: 1
          }}>
            MiTé
          </h2>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <motion.a
              href="https://wa.me/351912318665"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-[#C9A876] text-white rounded-full transition-all hover:bg-[#B89760] hover:scale-105"
              style={{ fontWeight: 500, letterSpacing: '0.5px' }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Marcar Consulta
            </motion.a>
            <motion.a
              href="https://instagram.com/mite_microeesteticafacial"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border-2 border-white text-white rounded-full transition-all hover:bg-white/10 hover:scale-105"
              style={{ fontWeight: 500, letterSpacing: '0.5px' }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Seguir Instagram
            </motion.a>
          </div>
        </motion.div>
      </motion.section>

      {/* Quem Sou Section */}
      <motion.section
        className="py-24 px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-8" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            color: '#8B7355',
            letterSpacing: '0.02em'
          }}>
            Quem Sou
          </h2>
          <p className="leading-relaxed" style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
            color: '#6B5D52',
            fontWeight: 300,
            lineHeight: 1.8
          }}>
            Na minha clínica poderá encontrar <span style={{ fontWeight: 600 }}>Naturalidade</span>, <span style={{ fontWeight: 600 }}>Rigor</span> e <span style={{ fontWeight: 600 }}>Profissionalismo</span>. Com mais de 10 anos de experiência, é garantido que você esteja nas mãos de uma profissional.
          </p>
        </div>
      </motion.section>

      {/* Serviços Section */}
      <motion.section
        className="py-24 px-6 bg-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-16" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            color: '#8B7355',
            letterSpacing: '0.02em'
          }}>
            Serviços
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div
                key={service.category}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <h3 className="mb-6 pb-3 border-b border-[#C9A876]" style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.75rem',
                  fontWeight: 500,
                  color: '#8B7355'
                }}>
                  {service.category}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li key={item} style={{
                      fontSize: '1.05rem',
                      color: '#6B5D52',
                      fontWeight: 300
                    }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Gallery Section */}
      <section
        ref={sectionRef}
        className="section-antes-depois overflow-hidden h-screen flex items-center"
      >
        <div className="w-full">
          <h2 className="text-center mb-16 px-6" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            color: '#8B7355',
            letterSpacing: '0.02em'
          }}>
            Antes & Depois
          </h2>

          <div
            ref={cardsContainerRef}
            className="flex gap-8 px-6"
            style={{ width: `${beforeAfterGallery.length * 100}vw` }}
          >
            {beforeAfterGallery.map((item, idx) => (
              <div
                key={idx}
                className="card-duplo flex-shrink-0 bg-white rounded-2xl shadow-xl overflow-hidden relative"
                style={{
                  width: 'calc(100vw - 12rem)',
                  maxWidth: '1200px',
                  height: '70vh',
                  maxHeight: '600px'
                }}
              >
                <div className="grid grid-cols-2 h-full">
                  {/* Antes */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.before}
                      alt={`Antes ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-[#8B7355]/90 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
                      <span style={{
                        fontFamily: 'Playfair Display, serif',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        letterSpacing: '0.02em'
                      }}>
                        Antes
                      </span>
                    </div>
                  </div>

                  {/* Depois */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.after}
                      alt={`Depois ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#C9A876]/90 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
                      <span style={{
                        fontFamily: 'Playfair Display, serif',
                        fontSize: '1.1rem',
                        fontWeight: 500,
                        letterSpacing: '0.02em'
                      }}>
                        Depois
                      </span>
                    </div>
                  </div>
                </div>

                {/* Título do Card */}
                <div
                  className="absolute bottom-0 left-0 right-0 text-center"
                  style={{
                    paddingBottom: '20px',
                    paddingTop: '60px',
                    background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 100%)',
                    backdropFilter: 'blur(2px)'
                  }}
                >
                  <h3 style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '14px',
                    fontWeight: 300,
                    color: '#FFFFFF',
                    letterSpacing: '0.05em',
                    textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)'
                  }}>
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <motion.section
        className="py-24 px-6 bg-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center mb-16" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            color: '#8B7355',
            letterSpacing: '0.02em'
          }}>
            Preçário
          </h2>

          <div className="space-y-6">
            {pricing.map((item, idx) => (
              <motion.div
                key={item.service}
                className="flex items-center justify-between pb-4 border-b border-dotted border-[#C9A876]/40"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <span style={{
                  fontSize: '1.15rem',
                  color: '#6B5D52',
                  fontWeight: 400
                }}>
                  {item.service}
                </span>
                <span style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.4rem',
                  color: '#8B7355',
                  fontWeight: 500
                }}>
                  {item.price}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="relative w-full overflow-hidden"
        style={{ paddingTop: '100px', paddingBottom: '100px' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9 }}
      >
        {/* background: warm gradient wash */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #F5EFE8 0%, #EDE3D8 40%, #E4D5C3 100%)'
          }}
        />
        {/* decorative gold horizontal rule above */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #C9A876 30%, #C9A876 70%, transparent)' }}
        />
        {/* decorative gold horizontal rule below */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(to right, transparent, #C9A876 30%, #C9A876 70%, transparent)' }}
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6">
          {/* headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
              fontWeight: 500,
              color: '#5C4A38',
              lineHeight: 1.25,
              marginBottom: '20px',
              maxWidth: '640px'
            }}
          >
            Pronta para realçar a sua beleza natural?
          </motion.h2>

          {/* sub-line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
              fontWeight: 300,
              color: '#7A6555',
              lineHeight: 1.7,
              marginBottom: '52px',
              maxWidth: '480px'
            }}
          >
            Reserve o seu momento de cuidado com resultados que falam por si.
          </motion.p>

          {/* CTA button */}
          <motion.a
            href="https://wa.me/351912318665"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'clamp(280px, 50vw, 380px)',
              padding: '18px 32px',
              background: 'linear-gradient(135deg, #8B7355 0%, #C9A876 60%, #B89A60 100%)',
              color: '#FFFFFF',
              borderRadius: '24px',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '1.05rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase' as const,
              textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(139, 115, 85, 0.35), 0 2px 8px rgba(139, 115, 85, 0.2)',
              transition: 'box-shadow 0.25s ease'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 14px 40px rgba(139, 115, 85, 0.5), 0 4px 12px rgba(139, 115, 85, 0.25)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(139, 115, 85, 0.35), 0 2px 8px rgba(139, 115, 85, 0.2)';
            }}
          >
            Agende já
          </motion.a>

          {/* reassurance micro-copy */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.78rem',
              fontWeight: 300,
              color: '#9E8872',
              marginTop: '20px',
              letterSpacing: '0.04em'
            }}
          >
            Via WhatsApp · Resposta rápida
          </motion.p>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        className="py-24 px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center mb-16" style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 500,
            color: '#8B7355',
            letterSpacing: '0.02em'
          }}>
            Perguntas Frequentes
          </h2>

          <Accordion.Root
            type="single"
            collapsible
            value={openFaq}
            onValueChange={setOpenFaq}
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="bg-white rounded-lg overflow-hidden border border-[#E8D5C4]/30"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors hover:bg-[#FAF8F5]">
                    <span style={{
                      fontSize: '1.15rem',
                      color: '#6B5D52',
                      fontWeight: 500
                    }}>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="transition-transform duration-300 text-[#C9A876]"
                      style={{
                        transform: openFaq === faq.id ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}
                      size={20}
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[accordion-up_0.2s_ease-out] data-[state=open]:animate-[accordion-down_0.2s_ease-out]">
                  <div className="px-6 pb-5 pt-2" style={{
                    fontSize: '1.05rem',
                    color: '#6B5D52',
                    fontWeight: 300,
                    lineHeight: 1.7
                  }}>
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-[#8B7355] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12 items-start">
            {/* Contactos */}
            <div className="flex flex-col">
              <h3 className="mb-6" style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600
              }}>
                Contacto
              </h3>
              <a
                href="tel:912318665"
                className="flex items-center gap-3 hover:text-[#E8D5C4] transition-colors"
                style={{ fontSize: '1.05rem', fontWeight: 300 }}
              >
                <Phone size={18} />
                912 318 665
              </a>
            </div>

            {/* Social */}
            <div className="flex flex-col">
              <h3 className="mb-6" style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600
              }}>
                Redes Sociais
              </h3>
              <div className="space-y-3">
                <a
                  href="https://instagram.com/mite_microeesteticafacial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#E8D5C4] transition-colors"
                  style={{ fontSize: '1.05rem', fontWeight: 300 }}
                >
                  <Instagram size={18} />
                  @mite_microeesteticafacial
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#E8D5C4] transition-colors"
                  style={{ fontSize: '1.05rem', fontWeight: 300 }}
                >
                  <Facebook size={18} />
                  Facebook
                </a>
              </div>
            </div>

            {/* Localização */}
            <div className="flex flex-col">
              <h3 className="mb-6" style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '1.5rem',
                fontWeight: 600
              }}>
                Localização
              </h3>
              <div className="flex items-start gap-3 mb-4" style={{ fontSize: '1.05rem', fontWeight: 300 }}>
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>46 R. da Estação<br />Cidade da Maia</span>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.5892967!2d-8.6208!3d41.2355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE0JzA3LjgiTiA4wrAzNycxNC45Ilc!5e0!3m2!1spt-PT!2spt!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '8px', filter: 'grayscale(20%) opacity(0.9)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização MiTé"
              />
            </div>
          </div>

          {/* Pagamentos */}
          <div className="mb-8 pb-8 border-b border-white/20">
            <h3 className="mb-4 text-center" style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.3rem',
              fontWeight: 500
            }}>
              Métodos de Pagamento
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-6">
              <div className="flex items-center gap-2" style={{ fontSize: '0.95rem', fontWeight: 300 }}>
                <Smartphone size={18} />
                MBWay
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: '0.95rem', fontWeight: 300 }}>
                <CreditCard size={18} />
                Cartão de Crédito
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: '0.95rem', fontWeight: 300 }}>
                <CreditCard size={18} />
                Cartão de Débito
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: '0.95rem', fontWeight: 300 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 10h14l-2 7H5l-2-7h4" />
                  <path d="M12 3v7" />
                  <circle cx="12" cy="17" r="2" />
                </svg>
                Apple Pay
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: '0.95rem', fontWeight: 300 }}>
                <DollarSign size={18} />
                Dinheiro
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="text-center space-y-2" style={{ fontSize: '0.85rem', fontWeight: 300, opacity: 0.8 }}>
            <p>
              Resolução Alternativa de Litígios de Consumo
            </p>
            <p>
              Este website está em conformidade com o RGPD e legislação portuguesa atual
            </p>
            <p className="pt-4" style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.9rem' }}>
              © 2026 MiTé – Micro & Estética Facial
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes accordion-down {
          from { height: 0; }
          to { height: var(--radix-accordion-content-height); }
        }
        @keyframes accordion-up {
          from { height: var(--radix-accordion-content-height); }
          to { height: 0; }
        }

        .card-duplo {
          transition: transform 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}