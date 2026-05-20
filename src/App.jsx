import { useState, useEffect, useCallback, useRef } from "react";

const PROFILE = {
  name: "Temuan Tia ⋆౨ৎ˚⟡˖",
  avatar: "https://cdn.lynkid.my.id/profile/20-05-2026/1779229586640_6255918.webp",
  bio: "Sharing little things i genuinely like 🫶",
  socials: [
    { label: "TikTok", icon: "https://storage.googleapis.com/mogawe_bucket/Homepage/socmed/tiktok_3116491.png", url: "https://www.tiktok.com/@temuantia" },
  ],
};

const CATEGORIES = ["All", "Beauty", "Fashion", "Electronics", "Home & Living", "Fitness"];

const PRODUCTS = [
  {
    id: 1,
    title: "Laneige Lip Sleeping Mask",
    description: "Overnight hydration that transforms dry lips. My holy grail winter staple.",
    image: "https://images.unsplash.com/photo-1631214524020-3c69f3d43a15?w=600&auto=format&fit=crop",
    category: "Beauty",
    productUrl: "https://example.com",
    badge: "Best Seller",
  },
  {
    id: 2,
    title: "Uniqlo Ultra Light Down Jacket",
    description: "Packs into a tiny pouch but keeps you incredibly warm. Travel essential.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop",
    category: "Fashion",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 3,
    title: "Sony WH-1000XM5",
    description: "Best noise cancellation I've ever used. Game changer for focus work and travel.",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&auto=format&fit=crop",
    category: "Electronics",
    productUrl: "https://example.com",
    badge: "Top Pick",
  },
  {
    id: 4,
    title: "COSRX Snail Mucin Essence",
    description: "Faded my acne scars in 3 weeks. The hype is very real for this one.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&auto=format&fit=crop",
    category: "Beauty",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 5,
    title: "IKEA KALLAX Shelf Unit",
    description: "The most versatile storage ever. I own three of these in different rooms.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop",
    category: "Home & Living",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 6,
    title: "Lululemon Align Leggings",
    description: "Buttery soft fabric that holds shape after 100 washes. Worth every penny.",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&auto=format&fit=crop",
    category: "Fitness",
    productUrl: "https://example.com",
    badge: "My Fave",
  },
  {
    id: 7,
    title: "Kindle Paperwhite",
    description: "Read in any lighting, lasts weeks on one charge. The best reading device.",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop",
    category: "Electronics",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 8,
    title: "Tatcha The Dewy Skin Cream",
    description: "Plump, glowy skin from day one. Luxurious but genuinely effective.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop",
    category: "Beauty",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 9,
    title: "Dyson Airwrap Styler",
    description: "Does my whole hair routine in 15 minutes. Pricey but changed my mornings.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop",
    category: "Beauty",
    productUrl: "https://example.com",
    badge: "Trending",
  },
  {
    id: 10,
    title: "Manduka PRO Yoga Mat",
    description: "Professional grade, non-slip surface. I've had mine for 4 years.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop",
    category: "Fitness",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 11,
    title: "Aesop Resurrection Hand Balm",
    description: "Intensely nourishing and smells absolutely divine. My desk essential.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&auto=format&fit=crop",
    category: "Beauty",
    productUrl: "https://example.com",
    badge: null,
  },
  {
    id: 12,
    title: "Muji Aroma Diffuser",
    description: "Minimal design that looks beautiful anywhere. Whisper quiet operation.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop",
    category: "Home & Living",
    productUrl: "https://example.com",
    badge: null,
  },
];

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function ProfileHeader({ profile }) {
  return (
    <div className="flex flex-col items-center text-center pt-10 pb-8 px-4">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-stone-200 ring-offset-2 shadow-sm">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-full h-full object-cover bg-amber-50"
            loading="lazy"
          />
        </div>
      </div>

      <h1 className="text-2xl font-semibold text-stone-900 tracking-tight">{profile.name}</h1>
      <p className="mt-1.5 text-stone-500 text-sm leading-relaxed max-w-xs">{profile.bio}</p>

      <div className="flex items-center gap-2 mt-4">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            aria-label={s.label}
            className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 text-xs font-semibold transition-colors duration-150"
          >
            <img
              src={s.icon}
              alt={s.label}
              className="w-6 h-6 object-contain"
            />
          </a>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-5 text-center">
        <div>
          <p className="text-lg font-semibold text-stone-900">{PRODUCTS.length}</p>
          <p className="text-xs text-stone-400 mt-0.5">Products</p>
        </div>
        <div className="w-px h-8 bg-stone-200" />
        <div>
          <p className="text-lg font-semibold text-stone-900">{CATEGORIES.length - 1}</p>
          <p className="text-xs text-stone-400 mt-0.5">Categories</p>
        </div>
        <div className="w-px h-8 bg-stone-200" />
        <div>
          <p className="text-lg font-semibold text-stone-900">100%</p>
          <p className="text-xs text-stone-400 mt-0.5">Honest</p>
        </div>
      </div>
    </div>
  );
}

function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);
  return (
    <div className="relative">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
      </svg>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-10 pr-10 py-3 rounded-2xl bg-stone-100 border border-transparent focus:border-stone-300 focus:bg-white focus:outline-none text-sm text-stone-800 placeholder-stone-400 transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-stone-300 hover:bg-stone-400 flex items-center justify-center transition-colors"
          aria-label="Clear search"
        >
          <svg className="w-3 h-3 text-stone-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

function CategoryTabs({ categories, active, onChange }) {
  const tabRef = useRef(null);
  const activeRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    if (activeRef.current && tabRef.current) {
      const container = tabRef.current.getBoundingClientRect();
      const el = activeRef.current.getBoundingClientRect();
      setIndicator({ left: el.left - container.left, width: el.width });
    }
  }, [active]);

  return (
    <div
      ref={tabRef}
      className="flex gap-1 overflow-x-auto scrollbar-hide pb-0.5 relative"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      <div
        className="absolute bottom-0 h-0.5 bg-stone-800 rounded-full transition-all duration-300 ease-out"
        style={{ left: indicator.left, width: indicator.width }}
      />
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            ref={isActive ? activeRef : null}
            onClick={() => onChange(cat)}
            className={`relative flex-shrink-0 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all duration-200 whitespace-nowrap ${isActive
              ? "text-stone-900"
              : "text-stone-400 hover:text-stone-600"
              }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

function ProductCard({ product }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <a
      href={product.productUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-stone-100 hover:border-stone-200 hover:shadow-lg hover:shadow-stone-100 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden bg-stone-50 aspect-[4/3]">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-50 animate-pulse" />
        )}
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"
            }`}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-stone-900 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-stone-500 text-xs font-medium px-2.5 py-1 rounded-full border border-stone-100">
          {product.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="font-semibold text-stone-900 text-sm leading-snug line-clamp-2 group-hover:text-stone-700 transition-colors">
          {product.title}
        </h3>
        {product.description && (
          <p className="text-stone-400 text-xs leading-relaxed line-clamp-2 flex-1">
            {product.description}
          </p>
        )}
        <div className="mt-2 pt-3 border-t border-stone-50">
          <div className="flex items-center justify-between gap-2">
            <span></span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 group-hover:gap-2 transition-all duration-200">
              View Product
              <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
          <svg className="w-7 h-7 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </div>
        <p className="text-stone-500 font-medium text-sm">No products found</p>
        <p className="text-stone-400 text-xs mt-1">Try a different search or category</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product, i) => (
        <div
          key={product.id}
          className="animate-fadeIn"
          style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const debouncedSearch = useDebounce(search, 250);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      p.description?.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.35s ease-out; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-4">
        <ProfileHeader profile={PROFILE} />

        <div className="sticky top-0 z-20 bg-stone-50/95 backdrop-blur-sm pt-3 pb-3 -mx-4 px-4 border-b border-stone-100">
          <SearchBar value={search} onChange={setSearch} />
          <div className="mt-3 border-b border-stone-200">
            <CategoryTabs
              categories={CATEGORIES}
              active={activeCategory}
              onChange={(cat) => {
                setActiveCategory(cat);
                setSearch("");
              }}
            />
          </div>
        </div>

        <div className="py-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-stone-400">
              {debouncedSearch || activeCategory !== "All"
                ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`
                : `${PRODUCTS.length} products`}
            </p>
            {(debouncedSearch || activeCategory !== "All") && (
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="text-xs text-stone-400 hover:text-stone-600 underline underline-offset-2 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>

          <ProductGrid products={filtered} />
        </div>

        <footer className="text-center py-10 border-t border-stone-100">
          <p className="text-xs text-stone-400">
            Links on this page may be affiliate links. I earn a small commission at no extra cost to you. 💛
          </p>
        </footer>
      </div>
    </div>
  );
}
