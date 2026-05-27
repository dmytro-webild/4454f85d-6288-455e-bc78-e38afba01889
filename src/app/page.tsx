"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Car, Gauge, Leaf, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Servizi",
          id: "#services",
        },
        {
          name: "Qualità",
          id: "#quality",
        },
        {
          name: "Testimonianze",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contatti",
          id: "#contact",
        },
      ]}
      brandName="Auto Riparazioni"
      button={{
        text: "Preventivo Veloce",
        href: "https://wa.me/?text=Vorrei%20un%20preventivo%20per%20la%20riparazione%20della%20mia%20auto.",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroCarouselLogo
      logoText="Riparazione Auto Senza Stress, Subito"
      description="Danneggiamento minore o sinistro grave? Ritiriamo la tua vettura, ti diamo un'auto sostitutiva gratis e gestiamo tutto con l'assicurazione a zero anticipo. Preventivo in pochi minuti via foto."
      buttons={[
        {
          text: "Invia Foto su WhatsApp",
          href: "https://wa.me/?text=Vorrei%20un%20preventivo%20per%20la%20riparazione%20della%20mia%20auto.",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coworkers-car-service-using-professional-mechanical-tool-repair-broken-engine-efficient-workers-garage-repairing-client-automobile-ensuring-optimal-automotive-performance-close-up_482257-73057.jpg",
          imageAlt: "Damaged car in a modern auto repair shop with technicians assessing damage",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-giving-order-curbside-pickup_23-2149106378.jpg",
          imageAlt: "Customer receiving keys to a courtesy vehicle from a professional service advisor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-painter-using-gun-paint-car-shop_23-2149750070.jpg",
          imageAlt: "Car being painted in an eco-friendly oven painting booth, highlighting original paint preservation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22285.jpg",
          imageAlt: "A perfectly repaired car with a glossy finish, ready for customer pickup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-service-icon-sign-symbol_53876-132171.jpg",
          imageAlt: "Hands exchanging documents, symbolizing hassle-free insurance claim management",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-polishing-car-with-orbital-applicator_1303-30572.jpg",
          imageAlt: "Close-up of a technician meticulously checking a car's original paint for preservation",
        },
      ]}
      autoplayDelay={4000}
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="La Tua Soluzione Completa per Ogni Danno"
      metrics={[
        {
          icon: ShieldCheck,
          label: "Qualità Certificata",
          value: "100%",
        },
        {
          icon: Gauge,
          label: "Rapidità Garantita",
          value: "24/7",
        },
        {
          icon: Leaf,
          label: "Ecologico",
          value: "A++",
        },
        {
          icon: Car,
          label: "Auto Sostitutiva",
          value: "Gratis",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Verniciatura Eco-Friendly",
          description: "Utilizziamo vernici all'acqua e forni di ultima generazione per un risultato impeccabile e sostenibile.",
          tag: "Innovazione",
          imageSrc: "http://img.b2bpic.net/free-photo/male-painter-dressed-hazmat-suit-inside-car-shop_23-2149750019.jpg",
          imageAlt: "Modern car in an eco-friendly paint booth",
        },
        {
          id: "f2",
          title: "Vettura Sostitutiva Gratuita",
          description: "Non ti lasciamo mai a piedi. Un'auto di cortesia disponibile per tutta la durata della riparazione.",
          tag: "Comodità",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-delivery-guy-car_23-2148546122.jpg",
          imageAlt: "Happy customer receiving keys to a courtesy car",
        },
        {
          id: "f3",
          title: "Gestione Sinistri Senza Stress",
          description: "Ci occupiamo noi di tutte le pratiche assicurative, senza alcun anticipo e burocrazia per te.",
          tag: "Tranquillità",
          imageSrc: "http://img.b2bpic.net/free-photo/tired-young-woman-car-driver-suffering-from-headache-migraine-driving-vehicle_169016-46709.jpg",
          imageAlt: "Documents being exchanged for insurance claims",
        },
        {
          id: "f4",
          title: "Preservazione Vernice Originale",
          description: "Tecniche avanzate per riparare i danni minimi mantenendo la vernice originale della tua auto.",
          tag: "Eccellenza",
          imageSrc: "http://img.b2bpic.net/free-photo/male-painter-hazmat-suit-inside-car-shop_23-2149750028.jpg",
          imageAlt: "Close-up of a technician inspecting car paint for preservation",
        },
      ]}
      title="I Nostri Servizi Esclusivi"
      description="Dalla verniciatura ecologica alla gestione completa dei sinistri, offriamo soluzioni all'avanguardia per la tua auto."
    />
  </div>

  <div id="repair-solutions" data-section="repair-solutions">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Carrozzeria",
          name: "Riparazione Danni Minori",
          price: "Da €150",
          rating: 5,
          reviewCount: "120 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-cleaning-front-car_23-2148510571.jpg",
          imageAlt: "Car with minor dent being repaired",
        },
        {
          id: "p2",
          brand: "Carrozzeria",
          name: "Interventi per Sinistri Gravi",
          price: "Su Preventivo",
          rating: 5,
          reviewCount: "85 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-servicing-car_1170-1597.jpg",
          imageAlt: "Car with significant collision damage",
        },
        {
          id: "p3",
          brand: "Vetratura",
          name: "Sostituzione e Riparazione Vetri",
          price: "Da €80",
          rating: 4,
          reviewCount: "70 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/male-worker-wrapping-car-with-ptotective-foil_1303-27651.jpg",
          imageAlt: "Technician replacing a car windshield",
        },
        {
          id: "p4",
          brand: "Interni",
          name: "Pulizia e Riparazione Interni",
          price: "Da €100",
          rating: 5,
          reviewCount: "95 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/man-polish-salon-car-garage_1157-36593.jpg",
          imageAlt: "Luxury car interior after professional cleaning",
        },
        {
          id: "p5",
          brand: "Meccanica",
          name: "Manutenzione e Controllo Pneumatici",
          price: "Da €60",
          rating: 4,
          reviewCount: "60 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/male-car-mechanic-working-car-repair-shop_23-2150367571.jpg",
          imageAlt: "Mechanic changing car tire",
        },
        {
          id: "p6",
          brand: "Elettrico",
          name: "Diagnostica Avanzata Veicoli Elettrici",
          price: "Da €200",
          rating: 5,
          reviewCount: "45 Recensioni",
          imageSrc: "http://img.b2bpic.net/free-photo/mid-section-woman-using-laptop-while-charging-electric-car_107420-94903.jpg",
          imageAlt: "Technician performing diagnostics on an electric vehicle",
        },
      ]}
      title="Le Nostre Soluzioni di Riparazione"
      description="Specializzati in ogni tipo di danno, garantiamo interventi precisi e duraturi per la tua vettura."
    />
  </div>

  <div id="expertise" data-section="expertise">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "20+",
          title: "Anni di Attività",
          items: [
            "Esperienza comprovata",
            "Team di esperti qualificati",
          ],
        },
        {
          id: "m2",
          value: "5000+",
          title: "Auto Riparate",
          items: [
            "Vetture restituite come nuove",
            "Massima cura dei dettagli",
          ],
        },
        {
          id: "m3",
          value: "98%",
          title: "Clienti Soddisfatti",
          items: [
            "Garanzia di qualità",
            "Supporto post-riparazione",
          ],
        },
      ]}
      title="La Nostra Esperienza in Numeri"
      description="Anni di dedizione e migliaia di clienti soddisfatti testimoniano la nostra eccellenza nel settore automotive."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Sono rimasto estremamente soddisfatto del servizio! La mia auto è tornata come nuova e la gestione del sinistro è stata impeccabile. Consigliatissimo!"
      rating={5}
      author="Marco Rossi"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/confident-young-man-showing-his-muscular_179666-1584.jpg",
          alt: "Marco Rossi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-young-businesswoman-with-folded-arms_1262-1775.jpg",
          alt: "Giulia Bianchi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/glad-mixed-race-student-studies-art-workplace_273609-28065.jpg",
          alt: "Luca Verdi",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-white-dress_23-2151936988.jpg",
          alt: "Anna Neri",
        },
        {
          src: "http://img.b2bpic.net/free-photo/indoor-portrait-bearded-young-man-with-trendy-hairstyle_273609-5203.jpg",
          alt: "Paolo Gialli",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "Come funziona la gestione del sinistro?",
          content: "Ci occupiamo noi di tutte le pratiche burocratiche con la tua assicurazione. Tu ci lasci l'auto e noi gestiamo tutto, senza anticipo di denaro da parte tua.",
        },
        {
          id: "faq2",
          title: "È disponibile un'auto sostitutiva?",
          content: "Sì, offriamo un'auto di cortesia gratuita per tutta la durata della riparazione, per garantirti la massima mobilità.",
        },
        {
          id: "faq3",
          title: "Quanto tempo ci vuole per un preventivo?",
          content: "Puoi inviarci delle foto del danno via WhatsApp e riceverai un preventivo dettagliato in pochi minuti, comodamente da casa.",
        },
        {
          id: "faq4",
          title: "La verniciatura è davvero ecologica?",
          content: "Assolutamente sì. Utilizziamo solo vernici all'acqua certificate e forni di ultima generazione che minimizzano l'impatto ambientale.",
        },
        {
          id: "faq5",
          title: "La vernice originale della mia auto sarà preservata?",
          content: "Sì, per danni minori applichiamo tecniche specifiche che permettono di riparare senza compromettere la vernice originale della tua vettura.",
        },
        {
          id: "faq6",
          title: "Cosa devo fare in caso di incidente?",
          content: "Contattaci immediatamente. Penseremo noi al ritiro del veicolo, alla gestione assicurativa e alla riparazione, riducendo al minimo il tuo disagio.",
        },
      ]}
      title="Domande Frequenti"
      description="Trova risposte rapide alle tue domande più comuni sui nostri servizi, processi e pagamenti."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Hai un danno? Richiedi Subito un Preventivo Gratuito!"
      buttons={[
        {
          text: "Invia Foto su WhatsApp",
          href: "https://wa.me/?text=Vorrei%20un%20preventivo%20per%20la%20riparazione%20della%20mia%20auto.",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Auto Riparazioni"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Termini di Servizio",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
