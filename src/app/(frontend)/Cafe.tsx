'use client'

import Image from 'next/image'
import { categories, menu, type MenuItem, type Category } from '@/lib/menu'
import { useActionState, useEffect, useRef, useState } from 'react'
import { maxQuantity } from '@/lib/order-validation'
import { submitOrder } from './order-action'

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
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
        <div role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined} className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-[radial-gradient(ellipse_at_top_left,#89553b,#41261d)] px-6 text-center font-display text-xl text-cream">
          <Icon name="cup" className="size-9" />{alt}
        </div>
      ) : <Image src={`/images/${image}.webp`} alt={alt} fill sizes="(max-width: 640px) 100vw, 50vw" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className="object-cover" />}
    </div>
  )
}

const primaryButton = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-rust px-5 text-sm font-semibold text-cream transition-colors hover:bg-[#733a26]'
const eyebrow = 'text-sm font-bold uppercase tracking-[0.19em] text-rust'
const frame = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[7.65%]'

function itemImage(item: MenuItem) {
  return item.image ?? item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function MenuCard({ item, onSelect, onOrder, compact = false }: { item: MenuItem; onSelect: (item: MenuItem) => void; onOrder: (item: MenuItem) => void; compact?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col rounded-lg border border-line bg-[#fffaf3]">
    <button type="button" aria-haspopup="dialog" onClick={() => onSelect(item)} className="group flex w-full flex-1 cursor-pointer flex-col overflow-hidden rounded-t-lg text-left transition-colors hover:bg-sand">
      <Photo image={itemImage(item)} alt="" className={compact ? 'aspect-[1.45] w-full' : 'aspect-[1.35] w-full'} />
      <div className={`flex w-full flex-1 items-center justify-between gap-2 ${compact ? 'p-3' : 'p-4'}`}>
        <div className="min-w-0">
          {!compact && <p className="text-xs font-bold uppercase tracking-[0.12em] text-rust">{item.category}</p>}
          <p className={`font-display font-semibold leading-tight tracking-tight ${compact ? 'text-lg' : 'mt-1 text-2xl'}`}>{item.name}</p>
        </div>
        {!compact && <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-rust transition-colors group-hover:border-rust group-hover:bg-rust group-hover:text-cream"><Icon name="arrow" className="size-4" /></span>}
      </div>
    </button>
    <div className={compact ? 'px-3 pb-3' : 'px-4 pb-4'}>
      <button type="button" aria-label={`Order ${item.name}`} aria-haspopup="dialog" onClick={() => onOrder(item)} className={`${primaryButton} w-full cursor-pointer`}>Order</button>
    </div>
    </div>
  )
}

function OrderForm({ item, onDone }: { item: MenuItem; onDone: () => void }) {
  const [state, action, pending] = useActionState(submitOrder, { message: '', success: false })
  const [quantity, setQuantity] = useState('1')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const result = useRef<HTMLParagraphElement>(null)
  useEffect(() => { if (state.success) result.current?.focus() }, [state.success])
  const input = 'mt-1 min-h-11 w-full rounded-md border border-line-strong bg-white px-3 text-base text-espresso'
  return state.success ? (
    <div className="mt-6 rounded-lg border border-line bg-sand p-4">
      <p ref={result} tabIndex={-1} role="status" className="text-sm leading-relaxed">{state.message}</p>
      <button className={`${primaryButton} mt-4`} type="button" onClick={onDone}>Back to menu</button>
    </div>
  ) : (
    <form action={action} className="mt-6 border-t border-line pt-5">
      <p className="text-sm text-muted">Send a request for this item. The café can confirm availability and pricing by phone.</p>
      <fieldset disabled={pending} className="mt-4 grid gap-4">
        <input type="hidden" name="item" value={item.name} />
        <label className="text-sm font-semibold">Quantity<input className={input} name="quantity" type="number" min={1} max={maxQuantity} required value={quantity} onChange={(e) => setQuantity(e.target.value)} /></label>
        <label className="text-sm font-semibold">Name<input className={input} name="customerName" autoComplete="name" minLength={2} maxLength={80} required value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="text-sm font-semibold">Phone number<input className={input} name="phone" type="tel" autoComplete="tel" maxLength={32} required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        {state.message && <p role="alert" className="text-sm font-semibold text-rust">{state.message}</p>}
        <button type="submit" className={`${primaryButton} w-full disabled:cursor-wait`}>{pending ? 'Sending request…' : 'Send order request'}</button>
      </fieldset>
    </form>
  )
}

function MenuDetails({ item, ordering, onSelect, onOrder, onClose }: { item: MenuItem | null; ordering: boolean; onSelect: (item: MenuItem) => void; onOrder: (item: MenuItem) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!item || !dialog.current) return
    if (!dialog.current.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialog.current.showModal()
    }
    dialog.current.scrollTop = 0
    title.current?.focus({ preventScroll: true })
  }, [item, ordering])

  const related = item ? menu.filter((other) => other !== item && other.category === item.category).slice(0, 3) : []

  return (
    <dialog
      ref={dialog}
      aria-labelledby="item-title"
      aria-describedby="item-description"
      onClose={() => { onClose(); opener.current?.focus({ preventScroll: true }); opener.current = null }}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[720px] overflow-y-auto overscroll-contain rounded-xl bg-cream p-0 text-espresso shadow-2xl backdrop:bg-espresso/70"
    >
      {item && (
        <div className="relative p-4 sm:p-6">
          <button type="button" aria-label="Close item details" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong bg-cream text-espresso hover:bg-sand sm:right-4 sm:top-4">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
          <div className="grid gap-5 sm:grid-cols-[1fr_1fr] sm:items-center">
            <Photo key={item.name} image={itemImage(item)} alt={item.name} eager className="aspect-[1.55] rounded-lg sm:aspect-square" />
            <div className="sm:pr-9">
              <p className={eyebrow}>{ordering ? 'Order request' : item.category}</p>
              <h2 ref={title} tabIndex={-1} id="item-title" className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{item.name}</h2>
              <p id="item-description" className="mt-3 text-base leading-relaxed text-muted">{item.description}</p>
              {!ordering && <button className={`${primaryButton} mt-4`} type="button" onClick={() => onOrder(item)}>Order</button>}
            </div>
          </div>
          {ordering && <OrderForm key={item.name} item={item} onDone={() => dialog.current?.close()} />}
          {!ordering && related.length > 0 && <section aria-labelledby="related-title" className="mt-6 border-t border-line pt-5">
            <h3 id="related-title" className="font-display text-2xl font-semibold tracking-tight">You might also like</h3>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {related.map((other) => <li key={other.name}><MenuCard item={other} onSelect={onSelect} onOrder={onOrder} compact /></li>)}
            </ul>
          </section>}
        </div>
      )}
    </dialog>
  )
}

export default function App() {
  const [category, setCategory] = useState<Category>('All')
  const [section, setSection] = useState('#home')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [ordering, setOrdering] = useState(false)
  const selectItem = (item: MenuItem) => { setOrdering(false); setSelectedItem(item) }
  const orderItem = (item: MenuItem) => { setOrdering(true); setSelectedItem(item) }
  const visibleMenu = menu.filter((item) => category === 'All' || item.category === category)
  useEffect(() => {
    const syncSection = () => setSection(window.location.hash || '#home')
    syncSection()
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
          <ul aria-label="Menu items" className="mt-6 grid gap-4 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleMenu.map((item) => <li key={item.name}><MenuCard item={item} onSelect={selectItem} onOrder={orderItem} /></li>)}
          </ul>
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
      <MenuDetails item={selectedItem} ordering={ordering} onSelect={selectItem} onOrder={orderItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}
