import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  UsersRound,
  Shirt,
  Armchair,
  Star,
  Gem,
  Handshake,
  Truck,
  Send,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Menu,
  X,
} from "lucide-react";
import logo from "../assets/aura-logo.png";
import hero from "../assets/hero-gifting-clean.webp";
import hamper from "../assets/gift-hampers.webp";
import welcome from "../assets/welcome-kits.webp";
import merch from "../assets/branded-merchandise.webp";
import furniture from "../assets/office-furniture.webp";
import custom from "../assets/customised-gifts.webp";
import about from "../assets/about-aura.webp";
import galleryBox from "../assets/gallery-gift-box.webp";
import drinkware from "../assets/gallery-drinkware.webp";
import stationery from "../assets/gallery-stationery.webp";
import wooden from "../assets/gallery-wooden-box.webp";
import apparel from "../assets/gallery-apparel.webp";

const whatsappMessage =
  "Hi, I'm interested in Aura's corporate gifting services. Please share more details.";
const whatsappUrl = (phone: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
const instagramProfileUrl =
  "https://www.instagram.com/auracorporategifting_furniture?cnvx=ZDRlcDlucDBuejdn";

const collections = [
  {
    name: "Gift Hampers",
    image: hamper,
    icon: Gift,
    description:
      "Thoughtfully curated hampers for celebrations, corporate events and employee appreciation.",
  },
  {
    name: "Welcome Kits",
    image: welcome,
    icon: UsersRound,
    description:
      "Make every first day memorable with personalised joining kits, diaries, pens, water bottles, mugs, keychains and cardholders.",
  },
  {
    name: "Branded Merchandise",
    image: merch,
    icon: Shirt,
    description:
      "Customised T-shirts, jackets, hoodies and uniforms. Backpacks, laptop bags, travel bags, school bags, jute bags and paper bags. We also offer ID cards, brochures and calendars.",
  },
  {
    name: "Office Furniture",
    image: furniture,
    icon: Armchair,
    description:
      "Workstations, office chairs, meeting tables, conference tables, lockers, storage units and filing cabinets for your workplace.",
  },
  {
    name: "Customised Gifts",
    image: custom,
    icon: Star,
    description:
      "Festival gifting, traditional gifts, personalised gifts, trophies and mementos, and electronic gadgets for every occasion.",
  },
];
const gallery = [
  { image: galleryBox, name: "Ribbon-tied gift box" },
  { image: drinkware, name: "Insulated drinkware set" },
  { image: stationery, name: "Executive stationery box" },
  { image: wooden, name: "Wooden box and desk set" },
  { image: apparel, name: "Branded apparel and cap" },
  ...collections.map((item) => ({ image: item.image, name: item.name })),
];
const slides = [
  { image: hero, name: "Premium Aura gift box, notebook, pen and bottle" },
  { image: about, name: "Gold and navy corporate gift boxes" },
  { image: welcome, name: "Aura personalised welcome kit" },
];
const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#home" aria-label="Aura home" className={`brand ${footer ? "brand-footer" : ""}`}>
      <img src={logo} width="124" height="68" alt="Aura Corporate Gifting" />
    </a>
  );
}
function Modal({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="aura-modal">
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Description className="sr-only">
            Explore Aura corporate gifting and furniture.
          </Dialog.Description>
          {children}
          <Dialog.Close className="modal-close" aria-label="Close dialog">
            <X size={22} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function AuraSite() {
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [slide, setSlide] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [contact, setContact] = useState(false);
  const [more, setMore] = useState(false);
  const [galleryRef, galleryApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    loop: true,
  });
  useEffect(() => {
    setReady(true);
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const chosen = selected === null ? null : collections[selected];
  const photo = lightbox === null ? null : gallery[lightbox];
  const activeSlide = slides[slide] ?? slides[0]!;
  const changeSlide = (direction: number) =>
    setSlide((current) => (current + direction + slides.length) % slides.length);
  const openContact = () => {
    setMobile(false);
    setContact(true);
  };
  return (
    <div className="aura-site">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <Brand />
          <nav aria-label="Main navigation" className={mobile ? "nav-links is-open" : "nav-links"}>
            <a href="#home" className="nav-home" onClick={() => setMobile(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setMobile(false)}>
              About
            </a>
            <div className="collection-menu">
              <button aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)}>
                Collections <ChevronDown size={13} />
              </button>
              {dropdown && (
                <div className="collection-dropdown">
                  {collections.map((item, index) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        setSelected(index);
                        setDropdown(false);
                        setMobile(false);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href="#gallery" onClick={() => setMobile(false)}>
              Gallery
            </a>
            <a href="#contact" onClick={() => setMobile(false)}>
              Contact
            </a>
          </nav>
          <button className="pill header-enquire" onClick={openContact}>
            <Send size={16} /> Enquire Now
          </button>
          <button
            className="mobile-toggle"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="home" className="hero" aria-label="Aura introduction">
          <div className="hero-photo">
            <img
              key={slide}
              src={activeSlide.image}
              alt={activeSlide.name}
              width="559"
              height="373"
              fetchPriority="high"
            />
          </div>
          <div className="hero-content">
            <p className="eyebrow">THOUGHTFUL · PREMIUM · MEMORABLE</p>
            <h1>
              Aura Corporate
              <br />
              Gifting &amp; Furniture’s
            </h1>
            <p className="hero-description">
              We create meaningful connections through
              <br className="desktop-break" /> premium corporate gifts and stylish furniture.
            </p>
            <a className="pill" href="#collections">
              Explore Our Collection <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-gold-line" aria-hidden="true" />
          <div className="hero-dots">
            {slides.map((item, index) => (
              <button
                key={item.name}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={index === slide}
                onClick={() => setSlide(index)}
                className={index === slide ? "active" : ""}
              />
            ))}
          </div>
          {ready && (
            <div className="hero-arrows">
              <button aria-label="Previous hero slide" onClick={() => changeSlide(-1)}>
                <ChevronLeft size={19} />
              </button>
              <button aria-label="Next hero slide" onClick={() => changeSlide(1)}>
                <ChevronRight size={19} />
              </button>
            </div>
          )}
        </section>
        <section id="collections" className="collections section-container">
          <div className="section-heading">
            <h2>Our Collections</h2>
            <p>Customised gifting solutions for every occasion</p>
          </div>
          <div className="collection-grid">
            {collections.map((item, index) => (
              <button
                className="collection-card"
                key={item.name}
                onClick={() => setSelected(index)}
              >
                <div className="collection-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    width="185"
                    height="158"
                    loading="lazy"
                  />
                </div>
                <span className="collection-caption">
                  <item.icon size={25} strokeWidth={1.3} />
                  <span>{item.name}</span>
                  <span className="circle-arrow">
                    <ArrowRight size={15} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="about-photo">
            <img
              src={about}
              alt="Premium gold and navy Aura gift boxes with satin ribbons and flowers"
              width="437"
              height="262"
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <p className="eyebrow">ABOUT AURA</p>
            <h2>More Than Just Gifts</h2>
            <p>
              At Aura, we believe a gift is more than an item — it’s a gesture of appreciation. Our
              customised gifting solutions help you strengthen relationships, celebrate milestones,
              and create lasting impressions.
            </p>
            <button className="pill" onClick={() => setMore(true)}>
              Know More <ArrowRight size={16} />
            </button>
          </div>
          <div className="about-highlights">
            {[
              { Icon: Gem, text: "Premium Quality Products" },
              { Icon: Handshake, text: "Fully Customised Solutions" },
              { Icon: Truck, text: "On-Time Delivery" },
              { Icon: UsersRound, text: "Trusted Corporate Gifting Solutions" },
            ].map(({ Icon, text }) => (
              <div key={text}>
                <Icon size={34} strokeWidth={1} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="gallery" className="gallery-section section-container">
          <div className="section-heading">
            <h2>Our Gallery</h2>
            <p>A glimpse of our work</p>
          </div>
          <div className="gallery-arrows">
            <button aria-label="Previous gallery images" onClick={() => galleryApi?.scrollPrev()}>
              <ChevronLeft size={17} />
            </button>
            <button aria-label="Next gallery images" onClick={() => galleryApi?.scrollNext()}>
              <ChevronRight size={17} />
            </button>
          </div>
          <div className="gallery-viewport" ref={galleryRef}>
            <div className="gallery-track">
              {gallery.map((item, index) => (
                <button
                  className="gallery-item"
                  key={item.name}
                  aria-label={`View ${item.name}`}
                  onClick={() => setLightbox(index)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    width="185"
                    height="142"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="contact-banner section-container">
          <Send className="contact-plane" size={40} strokeWidth={1} />
          <div>
            <h2>Let’s Create Something Special Together</h2>
            <p>Get in touch with us for customised gifting solutions.</p>
          </div>
          <button className="pill pill-gold" onClick={openContact}>
            Contact Us <ArrowRight size={17} />
          </button>
          <div className="gift-decoration" aria-hidden="true">
            <Gift size={140} strokeWidth={0.65} />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <Brand footer />
          <div className="footer-divider" />
          <nav aria-label="Footer navigation">
            {links.slice(0, 2).map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
            <a href="#collections">Collections</a>
            {links.slice(2).map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="social-links">
            <a
              aria-label="Contact Aura on WhatsApp"
              href={whatsappUrl("919392998782")}
              target="_blank"
              rel="noopener noreferrer"
              className="social-whatsapp"
            >
              <MessageCircle />
            </a>
            <a
              aria-label="Visit Aura on Instagram"
              href={instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-instagram"
            >
              <Instagram />
            </a>
            <a aria-label="Call Aura" href="tel:9966009788" className="social-call">
              <Phone />
            </a>
            <a
              aria-label="Email Aura"
              href="mailto:auracorporates9966@gmail.com"
              className="social-email"
            >
              <Mail />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aura Corporate Gifting. All rights reserved.</span>
          <em>Gift. Inspire. Build Connections.</em>
        </div>
      </footer>
      <a className="back-to-top" href="#home" aria-label="Back to top">
        <ArrowUp size={21} />
      </a>
      <Modal
        open={chosen !== null}
        onOpenChange={(value) => {
          if (!value) setSelected(null);
        }}
        title={chosen?.name ?? "Our Collections"}
      >
        {chosen && (
          <>
            <img
              className="modal-product"
              src={chosen.image}
              alt={chosen.name}
              width="370"
              height="316"
            />
            <p>{chosen.description}</p>
            <button
              className="pill"
              onClick={() => {
                setSelected(null);
                setContact(true);
              }}
            >
              Enquire about this collection <ArrowRight size={17} />
            </button>
          </>
        )}
      </Modal>
      <Modal
        open={photo !== null}
        onOpenChange={(value) => {
          if (!value) setLightbox(null);
        }}
        title={photo?.name ?? "Our Gallery"}
      >
        {photo && (
          <>
            <img
              className="lightbox-image"
              src={photo.image}
              alt={photo.name}
              width="555"
              height="426"
            />
            <div className="lightbox-controls">
              <button
                aria-label="Previous lightbox image"
                onClick={() =>
                  setLightbox((current) => ((current ?? 0) - 1 + gallery.length) % gallery.length)
                }
              >
                <ChevronLeft />
              </button>
              <span>
                {(lightbox ?? 0) + 1} / {gallery.length}
              </span>
              <button
                aria-label="Next lightbox image"
                onClick={() => setLightbox((current) => ((current ?? 0) + 1) % gallery.length)}
              >
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </Modal>
      <Modal open={contact} onOpenChange={setContact} title="Let’s Create Something Special">
        <p>
          For corporate gifting, personalised welcome kits or office furniture, Aura helps you
          create something thoughtful and memorable.
        </p>
        <div className="contact-details">
          <a href={whatsappUrl("919966009788")} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />
            <span>WhatsApp · 9966009788</span>
          </a>
          <a href={whatsappUrl("919392998782")} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />
            <span>WhatsApp · 9392998782</span>
          </a>
          <a href="tel:9966009788">
            <Phone size={20} />
            <span>9966009788</span>
          </a>
          <a href="tel:9392998782">
            <Phone size={20} />
            <span>9392998782</span>
          </a>
          <a href="mailto:auracorporates9966@gmail.com">
            <Mail size={20} />
            <span>auracorporates9966@gmail.com</span>
          </a>
        </div>
        <p className="modal-note">
          Call or email us for customised gifting and furniture enquiries.
        </p>
      </Modal>
      <Modal open={more} onOpenChange={setMore} title="More Than Just Gifts">
        <img
          className="modal-product"
          src={about}
          alt="Aura corporate gifting"
          width="437"
          height="262"
        />
        <p>
          At Aura, we believe a gift is more than an item — it’s a gesture of appreciation. From
          welcome kits and employee appreciation gifts to corporate event gifting and office
          furniture, we offer thoughtful, customised solutions for your business.
        </p>
        <p>
          Our range includes trophies and mementos, ID cards, brochures, electronic gadgets,
          calendars, branded apparel and bags. We also supply electronic appliances including TVs,
          refrigerators, washing machines and air conditioners.
        </p>
        <button
          className="pill"
          onClick={() => {
            setMore(false);
            setContact(true);
          }}
        >
          Let’s talk <ArrowRight size={17} />
        </button>
      </Modal>
    </div>
  );
}
