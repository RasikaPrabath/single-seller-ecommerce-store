import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RefreshCw, ShoppingBag, Star, ChevronRight, Flame, Sparkles } from "lucide-react";
import { ProductCard } from "../../components/features/ProductCard";
import { ProductCardSkeleton } from "../../components/ui/Skeleton";
import { useProducts } from "../../hooks/useProducts";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// ─── Static Data ────────────────────────────────────────────────────────────────

const perks = [
  { icon: Truck,    title: "Free Shipping",    desc: "On all orders over $50",        accent: "#C9A96E" },
  { icon: Shield,   title: "Secure Payments",  desc: "256-bit SSL encryption",         accent: "#C9A96E" },
  { icon: RefreshCw,title: "Easy Returns",     desc: "Hassle-free 30-day policy",     accent: "#C9A96E" },
];

const categories = [
  { label: "Accessories", href: "/products?category=accessories", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" },
  { label: "Apparel",     href: "/products?category=apparel",     img: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80" },
  { label: "Footwear",    href: "/products?category=footwear",    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { label: "Tech",        href: "/products?category=tech",        img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80" },
];

const testimonials = [
  { name: "Sarah K.",  rating: 5, text: "Absolutely stunning quality. Every piece exceeded my expectations." },
  { name: "James M.",  rating: 5, text: "Fast shipping and the packaging is gorgeous. Will shop again." },
  { name: "Priya N.",  rating: 5, text: "Premium doesn't even cover it — this is luxury at a fair price." },
];

// ─── Animation Variants ──────────────────────────────────────────────────────────

const fadeUp   = { hidden: { opacity: 0, y: 28 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] } }) };
const fadeIn   = { hidden: { opacity: 0 },         visible: (i = 0) => ({ opacity: 1, transition: { delay: i * 0.08, duration: 0.5 } }) };

// ─── Sub-Components ─────────────────────────────────────────────────────────────

const SectionLabel = ({ children }) => (
  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-600 mb-3">
    <span className="block h-px w-6 bg-amber-500" />
    {children}
  </span>
);

const StarRating = ({ count }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
    ))}
  </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────────

export const HomePage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY     = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const { data: featuredData, isLoading: featuredLoading } = useProducts({ featured: true, limit: 8 });
  const { data: latestData,   isLoading: latestLoading   } = useProducts({ sort: "createdAt", order: "desc", limit: 8 });

  return (
    <>
      {/* ── Global Style ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --gold:   #C9A96E;
          --gold-l: #E8D5AD;
          --ink:    #0F0F0F;
          --paper:  #F9F6F0;
          --muted:  #7A7168;
          --border: rgba(201,169,110,0.18);
        }

        body { background: var(--paper); }

        .font-display { font-family: 'Cormorant Garamond', serif; }
        .font-body    { font-family: 'DM Sans', sans-serif; }

        .btn-gold {
          font-family: 'DM Sans', sans-serif;
          background: var(--gold);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 14px 32px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, transform 0.18s;
        }
        .btn-gold:hover { background: #b8945a; transform: translateY(-1px); }

        .btn-ghost {
          font-family: 'DM Sans', sans-serif;
          border: 1px solid rgba(255,255,255,0.25);
          color: #fff;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 13px 28px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        .btn-ghost:hover { background: rgba(255,255,255,0.08); }

        .category-card { position: relative; overflow: hidden; cursor: pointer; }
        .category-card img { transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
        .category-card:hover img { transform: scale(1.08); }
        .category-card .overlay { transition: opacity 0.3s; }
        .category-card:hover .overlay { opacity: 1 !important; }

        .marquee-track { animation: marquee 22s linear infinite; }
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }

        .grain::after {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 1;
        }
      `}</style>

      <div className="font-body min-h-screen" style={{ background: "var(--paper)", color: "var(--ink)" }}>

        {/* ═══════════════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════════════ */}
        <section ref={heroRef} className="relative overflow-hidden grain" style={{ height: "92vh", minHeight: 600, background: "#0a0905" }}>
          {/* BG image with parallax */}
          <motion.div style={{ y: heroY }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=85"
              alt=""
              className="w-full h-full object-cover opacity-40"
              style={{ objectPosition: "center 30%" }}
            />
            {/* Gold gradient vignette */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,9,5,0.85) 0%, rgba(10,9,5,0.55) 60%, rgba(201,169,110,0.08) 100%)" }} />
          </motion.div>

          {/* Decorative lines */}
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
          <div className="absolute top-0 bottom-0 left-16 w-px hidden lg:block" style={{ background: "linear-gradient(180deg, transparent, rgba(201,169,110,0.3), transparent)" }} />

          {/* Content */}
          <motion.div style={{ opacity: heroOpacity }} className="relative z-10 h-full flex flex-col justify-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-16 w-full">
              <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={0}>
                <SectionLabel>New Season Arrivals</SectionLabel>
              </motion.div>

              <motion.h1
                variants={fadeUp} initial="hidden" animate="visible" custom={1}
                className="font-display text-white leading-none mb-6"
                style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: 300, letterSpacing: "-0.01em" }}
              >
                Crafted for<br />
                <em style={{ color: "var(--gold)", fontStyle: "italic" }}>those who know.</em>
              </motion.h1>

              <motion.p
                variants={fadeUp} initial="hidden" animate="visible" custom={2}
                className="text-gray-400 mb-10 max-w-xl"
                style={{ fontSize: 16, lineHeight: 1.75, fontWeight: 300 }}
              >
                A curated edit of premium pieces — each selected for quality, intention, and lasting beauty.
              </motion.p>

              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3} className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-gold">
                  Shop the Collection <ArrowRight size={15} />
                </Link>
                <Link to="/products?featured=true" className="btn-ghost">
                  <Sparkles size={15} /> Featured Picks
                </Link>
                <Link to="/cart" className="btn-ghost">
                  <ShoppingBag size={15} /> View Cart
                </Link>
              </motion.div>

              {/* Trust badge */}
              <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={5}
                className="mt-14 flex items-center gap-3"
              >
                <StarRating count={5} />
                <span className="text-gray-400 text-sm">Trusted by <span className="text-white font-medium">12,000+</span> customers</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 right-12 hidden lg:flex flex-col items-center gap-2">
            <span className="text-gray-500 text-[10px] tracking-[0.2em] uppercase" style={{ writingMode: "vertical-rl" }}>Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            MARQUEE BANNER
        ═══════════════════════════════════════════════════════ */}
        <div className="overflow-hidden border-y" style={{ borderColor: "var(--border)", background: "var(--ink)", padding: "12px 0" }}>
          <div className="marquee-track flex whitespace-nowrap" style={{ width: "max-content" }}>
            {Array.from({ length: 2 }).map((_, ri) => (
              <div key={ri} className="flex">
                {["Premium Quality", "Free Shipping $50+", "New Arrivals Weekly", "30-Day Returns", "Secure Checkout", "Handpicked Pieces"].map((t, i) => (
                  <span key={i} className="font-display italic text-sm px-10" style={{ color: "var(--gold)", fontSize: 15, letterSpacing: "0.04em" }}>
                    {t} <span className="not-italic mx-2" style={{ color: "rgba(201,169,110,0.3)" }}>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            PERKS
        ═══════════════════════════════════════════════════════ */}
        <section style={{ background: "#fff", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x" style={{ divideColor: "var(--border)" }}>
            {perks.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="flex items-center gap-5 py-8 md:py-0 md:px-10 first:pt-0 last:pb-0 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex-shrink-0 h-12 w-12 rounded-full flex items-center justify-center" style={{ background: "rgba(201,169,110,0.1)", border: "1px solid var(--border)" }}>
                  <Icon size={20} style={{ color: "var(--gold)" }} />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: "var(--ink)" }}>{title}</p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SHOP BY CATEGORY
        ═══════════════════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-10">
            <SectionLabel>Browse</SectionLabel>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "var(--ink)" }}>
              Shop by Category
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(({ label, href, img }, i) => (
              <motion.div
                key={label}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
              >
                <Link to={href} className="category-card block group" style={{ aspectRatio: i === 0 ? "1/1.4" : "1/1.4" }}>
                  <div className="relative h-64 lg:h-80 overflow-hidden" style={{ background: "#1a1a1a" }}>
                    <img src={img} alt={label} className="w-full h-full object-cover opacity-80" />
                    <div className="overlay absolute inset-0 opacity-0" style={{ background: "rgba(201,169,110,0.25)" }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                      <span className="font-display text-white text-xl font-light italic">{label}</span>
                      <div className="h-8 w-8 rounded-full flex items-center justify-center" style={{ background: "var(--gold)" }}>
                        <ChevronRight size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            LATEST PRODUCTS
        ═══════════════════════════════════════════════════════ */}
        <section style={{ background: "#fff", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
            <div className="flex items-end justify-between mb-10">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <SectionLabel><Flame size={11} /> Just Added</SectionLabel>
                <h2 className="font-display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 300, color: "var(--ink)" }}>
                  Latest Products
                </h2>
              </motion.div>
              <Link to="/products" className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest hover:opacity-70 transition-opacity" style={{ color: "var(--gold)" }}>
                View all <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {latestLoading
                ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
                : latestData?.products?.map((p, i) => (
                    <motion.div key={p._id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i % 4}>
                      <ProductCard product={p} />
                    </motion.div>
                  ))
              }
            </div>

            <div className="mt-8 flex md:hidden justify-center">
              <Link to="/products" className="btn-gold text-xs">View All Products <ArrowRight size={13} /></Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            EDITORIAL BANNER
        ═══════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden grain" style={{ background: "var(--ink)", minHeight: 340 }}>
          <div className="absolute inset-0 opacity-15">
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=70" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <SectionLabel>Our Promise</SectionLabel>
              <h2 className="font-display text-white" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300, lineHeight: 1.2 }}>
                Every piece,<br /><em style={{ color: "var(--gold)" }}>thoughtfully chosen.</em>
              </h2>
            </div>
            <div className="flex flex-col gap-4 md:max-w-sm">
              <p className="text-gray-400 text-sm leading-relaxed">
                We work directly with artisans and premium manufacturers to bring you products that last — not fast fashion, not compromise. Just quality that stands the test of time.
              </p>
              <Link to="/products" className="btn-gold self-start">Explore the Collection <ArrowRight size={14} /></Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FEATURED PRODUCTS
        ═══════════════════════════════════════════════════════ */}
        <section className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
          <div className="flex items-end justify-between mb-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionLabel><Sparkles size={11} /> Handpicked</SectionLabel>
              <h2 className="font-display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 300, color: "var(--ink)" }}>
                Featured Products
              </h2>
            </motion.div>
            <Link to="/products?featured=true" className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest hover:opacity-70 transition-opacity" style={{ color: "var(--gold)" }}>
              View all <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredLoading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : featuredData?.products?.map((p, i) => (
                  <motion.div key={p._id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i % 4}>
                    <ProductCard product={p} />
                  </motion.div>
                ))
            }
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            TESTIMONIALS
        ═══════════════════════════════════════════════════════ */}
        <section style={{ background: "#fff", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
              <SectionLabel>Reviews</SectionLabel>
              <h2 className="font-display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 300, color: "var(--ink)" }}>
                What Our Customers Say
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map(({ name, rating, text }, i) => (
                <motion.div
                  key={name}
                  variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                  className="p-8 relative"
                  style={{ background: "var(--paper)", border: "1px solid var(--border)" }}
                >
                  <div className="font-display text-6xl leading-none mb-4 absolute top-4 right-6" style={{ color: "var(--gold-l)" }}>"</div>
                  <StarRating count={rating} />
                  <p className="text-sm leading-relaxed mt-4 mb-6" style={{ color: "var(--muted)", fontStyle: "italic" }}>{text}</p>
                  <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--ink)" }}>{name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            NEWSLETTER
        ═══════════════════════════════════════════════════════ */}
        <section style={{ background: "var(--paper)", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-2xl mx-auto px-6 py-20 text-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <SectionLabel>Stay in the Loop</SectionLabel>
              <h2 className="font-display mb-4" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 300, color: "var(--ink)" }}>
                First access to new arrivals
              </h2>
              <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
                Join our list and get early access to drops, exclusive offers, and style inspiration.
              </p>
              <div className="flex gap-0 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-5 py-3.5 text-sm outline-none"
                  style={{ border: "1px solid var(--border)", borderRight: "none", background: "#fff", color: "var(--ink)", fontFamily: "DM Sans, sans-serif" }}
                />
                <button className="btn-gold" style={{ borderRadius: 0, padding: "0 24px", whiteSpace: "nowrap" }}>
                  Subscribe
                </button>
              </div>
              <p className="text-xs mt-4" style={{ color: "rgba(122,113,104,0.6)" }}>No spam. Unsubscribe anytime.</p>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
};