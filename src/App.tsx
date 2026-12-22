import { useEffect, useState } from 'react'

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
]

const categories = ['All', 'Hot Coffee', 'Cold Coffee', 'Bakery', 'Mocktails', 'Soft Drinks', 'Cakes', 'Cookies', 'Desserts', 'Snacks'] as const
type Category = (typeof categories)[number]
type MenuItem = { name: string; category: Exclude<Category, 'All'>; image?: string; description: string }

const menu: MenuItem[] = [
  { name: 'Classic Cappuccino', category: 'Hot Coffee', image: 'cappuccino', description: 'Rich espresso, silky steamed milk, and a cloud of foam.' },
  { name: 'Iced Latte', category: 'Cold Coffee', image: 'iced-latte', description: 'Smooth espresso poured over ice and your choice of milk.' },
  { name: 'Butter Croissant', category: 'Bakery', image: 'croissant', description: 'Golden, flaky layers with a soft, buttery center.' },
  { name: 'Chocolate Layer Cake', category: 'Cakes', image: 'chocolate-cake', description: 'Tender chocolate sponge layered with dark chocolate frosting.' },
  { name: 'Virgin Mint Mojito', category: 'Mocktails', image: 'mint-mojito', description: 'Fresh mint and lime topped with soda over crushed ice.' },
  { name: 'Chocolate Chip Cookies', category: 'Cookies', image: 'chocolate-chip-cookies', description: 'Soft-centered cookies with crisp edges and chunks of chocolate.' },
  { name: 'Flat White', category: 'Hot Coffee', description: 'A double espresso topped with a thin layer of steamed milk.' },
  { name: 'Americano', category: 'Hot Coffee', description: 'Espresso lengthened with hot water for a clean, bold cup.' },
  { name: 'Cold Brew', category: 'Cold Coffee', description: 'Slow-steeped coffee served black over ice.' },
  { name: 'Iced Mocha', category: 'Cold Coffee', description: 'Espresso, milk, and dark cocoa poured over ice.' },
  { name: 'Almond Croissant', category: 'Bakery', description: 'Flaky pastry filled with almond cream and topped with toasted almonds.' },
  { name: 'Blueberry Muffin', category: 'Bakery', description: 'A soft vanilla muffin dotted with juicy blueberries.' },
  { name: 'Berry Basil Fizz', category: 'Mocktails', description: 'Crushed berries, fresh basil, lemon, and sparkling water.' },
  { name: 'Peach Ginger Spritz', category: 'Mocktails', description: 'Peach, bright citrus, and a splash of ginger ale.' },
  { name: 'Pineapple Cooler', category: 'Mocktails', description: 'Pineapple juice, lime, and a splash of soda.' },
  { name: 'Coca-Cola', category: 'Soft Drinks', description: 'Classic cola, served chilled.' },
  { name: 'Coca-Cola Zero Sugar', category: 'Soft Drinks', description: 'A chilled zero-sugar cola.' },
  { name: 'Sprite', category: 'Soft Drinks', description: 'A crisp lemon-lime soda.' },
  { name: 'Fanta Orange', category: 'Soft Drinks', description: 'Orange soda served cold.' },
  { name: 'Carrot Cake', category: 'Cakes', description: 'Spiced carrot sponge with tangy cream cheese frosting.' },
  { name: 'Lemon Loaf Cake', category: 'Cakes', description: 'A buttery slice with lemon zest and a tart glaze.' },
  { name: 'Oatmeal Raisin Cookie', category: 'Cookies', description: 'Chewy oats, sweet raisins, and a hint of cinnamon.' },
  { name: 'Butter Shortbread', category: 'Cookies', description: 'A crumbly, buttery biscuit for dipping in your coffee.' },
  { name: 'Affogato', category: 'Desserts', description: 'A scoop of vanilla gelato with a shot of hot espresso.' },
  { name: 'Salted Caramel Brownie', category: 'Desserts', description: 'A fudgy brownie finished with caramel and flaky sea salt.' },
  { name: 'Vanilla Panna Cotta', category: 'Desserts', description: 'Silky vanilla cream topped with berry compote.' },
  { name: 'Hummus & Pita', category: 'Snacks', description: 'Creamy chickpea dip with olive oil and warm pita wedges.' },
  { name: 'Tomato & Basil Bruschetta', category: 'Snacks', description: 'Toasted sourdough topped with fresh tomato, basil, and olive oil.' },
  { name: 'Spiced Roasted Nuts', category: 'Snacks', description: 'A handful of roasted almonds and cashews with mild spices.' },
  { name: 'Cheddar & Herb Scone', category: 'Snacks', description: 'A savory scone baked with mature cheddar and chopped chives.' },
]

function Icon({ name, className = 'size-5' }: { name: 'cup' | 'arrow' | 'pin'; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {name === 'cup' && <><path d="M4 9h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a2 2 0 0 1 0 4h-2M3 21h16M8 6c-2-2 2-2 0-4m4 4c-2-2 2-2 0-4" /></>}
      {name === 'arrow' && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === 'pin' && <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.4" /></>}
    </svg>
  )
}

function Spark({ className = 'size-4' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.9 8 4 11.1 12 12-8 .9-11.1 4-12 12C11.1 16 8 12.9 0 12 8 11.1 11.1 8 12 0Z" /></svg>
}

function Brand() {
  return (
    <a href="#home" aria-label="VSR Cafe home" className="inline-flex min-h-11 w-fit items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-full bg-rust text-cream"><Icon name="cup" className="size-[21px]" /></span>
      <span className="font-display text-[27px] font-bold leading-none tracking-tight">VSR <span className="font-medium italic">Cafe</span></span>
    </a>
  )
}

function Photo({ image, alt, className, eager = false }: { image: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-[#513124] ${className}`}>
      {failed ? (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-[radial-gradient(ellipse_at_top_left,#89553b,#41261d)] px-6 text-center font-display text-xl text-cream">
          <Icon name="cup" className="size-9" />{alt}
        </div>
      ) : <img src={`/images/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />}
    </div>
  )
}

const primaryButton = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-rust px-5 text-sm font-semibold text-cream transition-colors hover:bg-[#733a26]'
const eyebrow = 'text-sm font-bold uppercase tracking-[0.19em] text-rust'
const frame = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[7.65%]'

export default function App() {
  const [category, setCategory] = useState<Category>('All')
  const [section, setSection] = useState(() => window.location.hash || '#home')
  const visibleMenu = menu.filter((item) => category === 'All' || item.category === category)
  const featuredItems = visibleMenu.filter((item) => item.image)
  const menuGroups = categories
    .filter((value) => value !== 'All' && (category === 'All' || value === category))
    .map((label) => ({ label, items: visibleMenu.filter((item) => item.category === label && !item.image) }))
    .filter(({ items }) => items.length > 0)
  useEffect(() => {
    const syncSection = () => setSection(window.location.hash || '#home')
    window.addEventListener('hashchange', syncSection)
    return () => window.removeEventListener('hashchange', syncSection)
  }, [])

  return (
    <div id="home" className="min-h-screen bg-cream text-espresso">
      <header className="border-b border-line bg-cream">
        <div className={`${frame} flex min-h-[76px] flex-wrap items-center justify-between gap-x-3 py-2`}>
          <Brand />
          <nav aria-label="Main navigation" className="order-last flex w-full justify-center gap-5 sm:order-none sm:w-auto sm:gap-8">
            {nav.map(({ label, href }) => (
              <a key={href} href={href} aria-current={section === href ? 'location' : undefined} className={`relative inline-flex min-h-11 items-center px-1 text-sm font-semibold transition-colors hover:text-rust ${section === href ? 'text-rust after:absolute after:inset-x-1 after:bottom-1 after:h-px after:bg-rust' : 'text-muted'}`}>{label}</a>
            ))}
          </nav>
          <a href="#visit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-rust px-3.5 text-sm font-semibold text-rust transition-colors hover:bg-sand sm:px-4"><Icon name="pin" className="size-[17px]" /> Visit Us</a>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="relative isolate mx-auto grid max-w-[1600px] lg:grid-cols-[52%_48%]">
          <div className="relative flex min-w-0 flex-col items-start justify-center overflow-hidden px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[555px] lg:pl-[14.7%] lg:pr-10">
            <svg aria-hidden="true" viewBox="0 0 220 220" className="pointer-events-none absolute -bottom-20 -left-24 -z-10 w-72 text-[#ebdfd0]" fill="none" stroke="currentColor" strokeWidth="0.8">
              {[45, 54, 63, 72, 81, 90, 99, 108].map((r) => <circle key={r} cx="110" cy="110" r={r} />)}
            </svg>
            <p className={`${eyebrow} flex items-center gap-2.5`}><Spark className="size-3.5" /> Your neighborhood coffee spot</p>
            <h1 id="hero-title" className="mt-5 font-display text-[clamp(3.25rem,7.1vw,7rem)] font-medium leading-[0.94] tracking-[-0.055em]">
              Good coffee.<br /><em className="font-medium text-rust">Better days.</em>
            </h1>
            <p className="mt-7 max-w-[365px] text-base leading-[1.75] text-muted sm:text-lg">Slow down over a really good cup of coffee. Pair it with something buttery, and make yourself at home.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#menu" className={primaryButton}>Explore the Menu <Icon name="arrow" className="size-[19px]" /></a>
              <a href="#story" className="inline-flex min-h-12 items-center justify-center rounded-md border border-line-strong px-5 text-sm font-semibold transition-colors hover:bg-sand">Our Story</a>
            </div>
          </div>

          <div className="relative min-w-0">
            <Photo image="coffee-hero" alt="Cappuccino with leaf-shaped latte art on a sunlit wooden table" eager className="h-[clamp(280px,75vw,440px)] lg:h-full [&_img]:object-[50%_47%]" />
            <div aria-hidden="true" className="absolute bottom-5 left-5 grid size-[88px] -rotate-12 place-content-center justify-items-center gap-1 rounded-full bg-cream font-display text-[14px] font-semibold italic leading-none text-rust shadow-md ring-1 ring-rust/55 ring-inset lg:bottom-9 lg:left-[-40px] lg:size-[99px] lg:text-base">
              <span className="absolute inset-1.5 rounded-full border border-dashed border-rust/60" />
              <span>Brewed</span><Spark className="size-3" /><span>with care</span>
            </div>
          </div>
        </section>

        <div className="bg-espresso text-cream">
          <ul className="mx-auto flex max-w-xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-4 text-center text-[14px] font-semibold sm:gap-x-7">
            {['Specialty Coffee', 'Fresh Bakes', 'Good Company'].map((text) => <li key={text} className="flex items-center gap-2.5 sm:gap-3"><Spark className="size-3 text-[#e3ad8c]" />{text}</li>)}
          </ul>
        </div>

        <section id="menu" aria-labelledby="menu-title" className={`${frame} scroll-mt-6 py-14 sm:py-[66px]`}>
          <div className="text-center">
            <p className={`${eyebrow} flex items-center justify-center gap-2`}><Spark className="size-3.5" /> Made with care</p>
            <h2 id="menu-title" className="mt-2 font-display text-5xl font-medium leading-none tracking-[-0.045em] sm:text-[64px]">Cafe Favorites</h2>
            <p className="mx-auto mt-3 max-w-md text-base text-muted">Specialty coffee, alcohol-free mocktails, sweet treats, and light café bites.</p>
          </div>
          <div role="group" aria-label="Filter menu by category" className="mt-6 flex flex-wrap justify-center gap-2.5">
            {categories.map((value) => <button key={value} type="button" aria-pressed={value === category} onClick={() => setCategory(value)} className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors sm:px-5 ${value === category ? 'border-rust bg-rust text-cream' : 'border-line-strong text-espresso hover:bg-sand'}`}>{value}</button>)}
          </div>
          <p role="status" className="mt-4 text-center text-sm text-muted">{visibleMenu.length} menu {visibleMenu.length === 1 ? 'item' : 'items'} shown</p>
          {featuredItems.length > 0 && <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => item.image && (
              <article key={item.name} className="overflow-hidden rounded-lg border border-line bg-[#fffaf3]">
                <Photo image={item.image} alt={item.name} className="aspect-[1.65] [&_img]:object-[50%_52%]" />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-rust">{item.category}</p>
                  <h3 className="mt-1.5 font-display text-[30px] font-semibold leading-tight tracking-tight">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </article>
            ))}
          </div>}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuGroups.map(({ label, items }) => (
              <section key={label} aria-label={label} className="rounded-lg border border-line bg-[#fffaf3] p-5">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{label}</h3>
                <ul className="mt-2 divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.name} className="py-3 last:pb-0">
                      <h4 className="text-base font-semibold">{item.name}</h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Sample menu. Offerings are illustrative.</p>
        </section>

        <section id="story" aria-labelledby="story-title" className="scroll-mt-6 border-y border-line bg-sand">
          <div className={`${frame} grid items-center gap-8 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:py-20`}>
            <div className="relative isolate grid min-h-64 place-items-center overflow-hidden rounded-lg bg-espresso text-[#edc5ab]">
              <svg viewBox="0 0 300 260" aria-hidden="true" className="absolute h-full w-full text-[#785443]" fill="none" stroke="currentColor">
                {[62, 72, 82, 92, 102, 112, 122].map((r) => <circle key={r} cx="150" cy="130" r={r} />)}
              </svg>
              <Icon name="cup" className="z-10 size-[98px] rounded-full bg-espresso p-5" />
            </div>
            <div>
              <p className={eyebrow}>Our story</p>
              <h2 id="story-title" className="mt-2 font-display text-5xl leading-none tracking-[-0.04em] sm:text-6xl">A little pause<br /><em className="text-rust">in your day.</em></h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">VSR Cafe is built around a simple idea: a good cup of coffee can make an ordinary day feel special. Come for an espresso, catch up with a friend, or take a quiet moment for yourself.</p>
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-title" className={`${frame} flex scroll-mt-6 flex-col items-start gap-4 py-14 sm:py-20`}>
          <p className={`${eyebrow} flex items-center gap-2`}><Icon name="pin" /> Visit us</p>
          <h2 id="visit-title" className="font-display text-5xl leading-none tracking-[-0.04em] sm:text-6xl">See you for coffee.</h2>
          <p className="max-w-md text-base leading-relaxed text-muted">VSR Cafe’s address and opening hours haven’t been added yet. In the meantime, take a look at the cafe favorites.</p>
          <a href="#menu" className={primaryButton}>Browse the Menu <Icon name="arrow" className="size-[19px]" /></a>
        </section>
      </main>

      <footer className="border-t border-line bg-sand">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5`}>
          <Brand /><p className="text-sm text-muted">© {new Date().getFullYear()} VSR Cafe</p>
        </div>
      </footer>
    </div>
  )
}
