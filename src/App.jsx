import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Check, ChevronRight, Clock3, Menu, Quote, Send, Sparkles, Star, X } from 'lucide-react'

const WHATSAPP_NUMBER = '51999999999'

const cocktails = [
  { name: 'Pisco Sour', type: 'Clásico peruano', note: 'Pisco quebranta, limón sutil y espuma de clara.', image: 'https://images.unsplash.com/photo-1627916597330-cd3b8799c924?auto=format&fit=crop&w=900&q=85' },
  { name: 'Maracuyá Sour', type: 'Tropical', note: 'La intensidad del maracuyá fresco, perfectamente equilibrada.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85' },
  { name: 'Negroni', type: 'Aperitivo', note: 'Gin botánico, bitter italiano y vermut rojo.', image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=900&q=85' },
  { name: 'Mojito de Autor', type: 'Refrescante', note: 'Hierbabuena, ron añejo y un toque de jengibre.', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85' },
]

const packages = [
  { name: 'Esencial', guests: 'Hasta 50 invitados', items: ['Barra móvil elegante', '3 cócteles clásicos', 'Cristalería y garnish'], accent: false },
  { name: 'Signature', guests: 'Hasta 100 invitados', items: ['Diseño de carta a medida', '5 cócteles premium', 'Barra y decoración especial'], accent: true },
  { name: 'Corporativo', guests: 'Eventos de marca', items: ['Servicio integral', 'Coctelería personalizada', 'Equipo profesional completo'], accent: false },
]

const gallery = [
  { label: 'Matrimonios', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85', span: 'md:col-span-2 md:row-span-2' },
  { label: 'Celebraciones', image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85', span: '' },
  { label: 'Corporate nights', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85', span: '' },
  { label: 'Fiestas privadas', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85', span: 'md:col-span-2' },
]

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.65 } }

function SectionTitle({ eyebrow, title, text, light = false }) {
  return <motion.div {...reveal} className="max-w-2xl">
    <p className="font-mono text-[10px] font-medium uppercase tracking-[.22em] text-[#d5a958]">{eyebrow}</p>
    <h2 className={`font-display mt-4 text-4xl leading-[1.05] sm:text-5xl ${light ? 'text-[#181715]' : 'text-[#f7f4ed]'}`}>{title}</h2>
    {text && <p className={`mt-5 max-w-xl text-sm leading-7 ${light ? 'text-[#625d54]' : 'text-[#a7a49d]'}`}>{text}</p>}
  </motion.div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedCocktails, setSelectedCocktails] = useState([])
  const [form, setForm] = useState({ name: '', phone: '', email: '', event: '', date: '', time: '', location: '', guests: '', pack: '', details: '' })

  const selectCocktail = (name) => setSelectedCocktails((current) => current.includes(name) ? current.filter((cocktail) => cocktail !== name) : [...current, name])
  const updateForm = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  const sendQuote = (event) => {
    event.preventDefault()
    const message = `Hola, me gustaría solicitar una cotización.\n\n*DATOS DEL CLIENTE*\nNombre: ${form.name}\nTeléfono: ${form.phone}\nCorreo: ${form.email}\n\n*DATOS DEL EVENTO*\nTipo: ${form.event}\nFecha: ${form.date}\nHora: ${form.time}\nUbicación: ${form.location}\n\n*DETALLES*\nInvitados: ${form.guests}\nPromoción: ${form.pack}\n\n*Cócteles seleccionados:*\n${selectedCocktails.map((item) => `• ${item}`).join('\n') || 'Por definir'}\n\n*Comentarios:*\n${form.details || 'Sin comentarios adicionales.'}\n\nQuedo atento a la cotización.`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <main className="overflow-hidden bg-[#10100f] text-[#f7f4ed]">
    <header className="absolute z-20 w-full px-5 py-6 md:px-10 lg:px-16">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#inicio" className="font-display text-xl tracking-tight">NOIR<span className="text-[#d5a958]">.</span> BAR</a>
        <div className="hidden items-center gap-8 text-xs text-[#d4d0c6] lg:flex"><a href="#experiencia" className="hover:text-[#d5a958]">Experiencia</a><a href="#catalogo" className="hover:text-[#d5a958]">Cócteles</a><a href="#paquetes" className="hover:text-[#d5a958]">Paquetes</a><a href="#cotizar" className="rounded-full border border-[#d5a958]/70 px-5 py-2.5 text-[#f2d08e] transition hover:bg-[#d5a958] hover:text-[#171512]">Reservar evento</a></div>
        <button aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </nav>
      {menuOpen && <div className="absolute right-5 top-18 rounded-sm border border-white/10 bg-[#191816] p-5 lg:hidden"><div className="flex flex-col gap-4 text-sm"><a onClick={() => setMenuOpen(false)} href="#experiencia">Experiencia</a><a onClick={() => setMenuOpen(false)} href="#catalogo">Cócteles</a><a onClick={() => setMenuOpen(false)} href="#paquetes">Paquetes</a><a onClick={() => setMenuOpen(false)} href="#cotizar" className="text-[#d5a958]">Reservar evento</a></div></div>}
    </header>

    <section id="inicio" className="grain relative min-h-[760px] bg-[#191816]">
      <img src="https://images.unsplash.com/photo-1605270012917-bf4d9f7c0215?auto=format&fit=crop&w=2200&q=90" alt="Bartender preparando un cóctel" className="absolute inset-0 h-full w-full object-cover object-[58%_center] opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#10100f] via-[#10100f]/65 to-transparent" /><div className="absolute inset-0 bg-gradient-to-t from-[#10100f] via-transparent to-[#10100f]/20" />
      <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-end px-5 pb-18 pt-36 md:px-10 lg:px-16 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="max-w-2xl">
          <p className="font-mono mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[.22em] text-[#e4ba6d]"><span className="h-px w-8 bg-[#d5a958]" /> Coctelería para momentos únicos</p>
          <h1 className="font-display text-5xl leading-[.98] tracking-tight sm:text-6xl lg:text-8xl">Tu celebración<br /><i className="font-normal text-[#e1b760]">merece</i> una firma.</h1>
          <p className="mt-7 max-w-md text-sm leading-7 text-[#d6d1c7] sm:text-base">Barras de autor, servicio impecable y experiencias que tus invitados recordarán mucho después del último brindis.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#cotizar" className="flex items-center gap-3 bg-[#d5a958] px-6 py-4 text-xs font-bold uppercase tracking-[.12em] text-[#161512] transition hover:bg-[#f0ca7d]">Reservar evento <ArrowDownRight size={16} /></a><a href="#catalogo" className="flex items-center gap-3 border border-white/30 px-6 py-4 text-xs font-bold uppercase tracking-[.12em] transition hover:border-[#d5a958] hover:text-[#e5bd70]">Ver catálogo <ArrowRight size={16} /></a></div>
        </motion.div>
      </div>
      <div className="absolute bottom-7 right-5 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[.2em] text-[#d6d1c7]/60 md:flex md:right-10"><span>Desliza para descubrir</span><span className="h-8 w-px bg-[#d5a958]" /></div>
    </section>

    <section className="border-y border-white/8 bg-[#171614] py-5"><div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-3 px-5 font-mono text-[10px] uppercase tracking-[.14em] text-[#aaa69e]"><span>+8 años de experiencia</span><span className="text-[#d5a958]">✦</span><span>+350 eventos realizados</span><span className="text-[#d5a958]">✦</span><span>Servicio en Lima y alrededores</span></div></section>

    <section id="experiencia" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-16 lg:py-36">
      <motion.div {...reveal} className="image-zoom relative order-2 overflow-hidden lg:order-1"><img src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1100&q=85" alt="Coctelero profesional sirviendo una bebida" className="aspect-[4/5] w-full object-cover" /><div className="absolute bottom-0 right-0 bg-[#d5a958] px-6 py-5 text-[#181512]"><p className="font-display text-3xl leading-none">08</p><p className="mt-1 font-mono text-[9px] uppercase tracking-wider">años creando</p></div></motion.div>
      <div className="order-1 lg:order-2"><SectionTitle eyebrow="La persona detrás de la barra" title={<>Técnica, intuición<br />y <i className="text-[#d5a958]">hospitalidad.</i></>} text="Cada servicio comienza mucho antes de servir el primer cóctel. Diseñamos una propuesta que conversa con tu celebración, tus invitados y cada detalle de la noche." /><div className="mt-9 space-y-5 border-l border-[#d5a958]/60 pl-5 text-sm text-[#b9b5ad]"><p><b className="block pb-1 text-[#f0ede5]">Curaduría sin atajos</b>Destilados seleccionados e insumos frescos en cada evento.</p><p><b className="block pb-1 text-[#f0ede5]">Servicio que se anticipa</b>Un equipo presente, cálido y atento al ritmo de tus invitados.</p></div><a href="#cotizar" className="mt-9 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-[#e3ba6c] hover:text-[#f4d48e]">Conoce nuestra propuesta <ChevronRight size={16} /></a></div>
    </section>

    <section id="catalogo" className="bg-[#191816] px-5 py-24 md:px-10 lg:px-16 lg:py-32"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionTitle eyebrow="Carta de autor" title="Cócteles con carácter." text="Clásicos respetados y combinaciones con una mirada contemporánea." /><a href="#cotizar" className="hidden border-b border-[#d5a958] pb-2 text-xs uppercase tracking-widest text-[#d5a958] md:block">Arma tu selección</a></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cocktails.map((cocktail, index) => <motion.article {...reveal} transition={{ duration: .55, delay: index * .08 }} key={cocktail.name} className="image-zoom group overflow-hidden bg-[#24221e]"><div className="relative overflow-hidden"><img src={cocktail.image} alt={cocktail.name} className="aspect-[4/5] w-full object-cover" /><p className="absolute left-4 top-4 bg-[#171512]/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-[#e6c27f]">{cocktail.type}</p></div><div className="p-5"><h3 className="font-display text-xl">{cocktail.name}</h3><p className="mt-2 text-xs leading-5 text-[#aaa69e]">{cocktail.note}</p></div></motion.article>)}</div></div></section>

    <section id="paquetes" className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16 lg:py-36"><SectionTitle eyebrow="Propuestas para celebrar" title="Todo lo que necesitas. Nada que no." /><div className="mt-12 grid gap-4 lg:grid-cols-3">{packages.map((pack, index) => <motion.article {...reveal} transition={{ duration: .55, delay: index * .1 }} key={pack.name} className={`relative p-7 ${pack.accent ? 'bg-[#d5a958] text-[#171512]' : 'border border-white/10 bg-[#171614]'}`}><p className={`font-mono text-[10px] uppercase tracking-[.18em] ${pack.accent ? 'text-[#5a431e]' : 'text-[#d5a958]'}`}>{pack.guests}</p><h3 className="font-display mt-6 text-3xl">{pack.name}</h3><div className={`my-7 h-px ${pack.accent ? 'bg-[#80612d]/40' : 'bg-white/10'}`} /><ul className="space-y-4 text-sm">{pack.items.map((item) => <li key={item} className="flex gap-3"><Check size={16} className="mt-0.5 shrink-0" />{item}</li>)}</ul><a href="#cotizar" className={`mt-10 flex items-center justify-between border-b pb-3 text-xs font-bold uppercase tracking-wider ${pack.accent ? 'border-[#80612d]/50' : 'border-[#d5a958]/50 text-[#e3ba6c]'}`}>Solicitar propuesta <ArrowRight size={15} /></a></motion.article>)}</div></section>

    <section className="bg-[#e8e3d8] px-5 py-24 text-[#181715] md:px-10 lg:px-16 lg:py-32"><div className="mx-auto max-w-7xl"><SectionTitle light eyebrow="Momentos no repetibles" title="La barra, como punto de encuentro." text="Cada evento tiene su propio pulso. Nosotros sabemos leerlo." /><div className="mt-12 grid auto-rows-[180px] gap-3 md:grid-cols-4 md:auto-rows-[220px]">{gallery.map((item) => <div key={item.label} className={`image-zoom group relative overflow-hidden ${item.span}`}><img src={item.image} alt={`Evento: ${item.label}`} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" /><p className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[.18em] text-white">{item.label}</p></div>)}</div></div></section>

    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16 lg:py-36"><div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><SectionTitle eyebrow="La diferencia se nota" title={<>Hecho para que<br /><i className="text-[#d5a958]">disfrutes.</i></>} /><div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">{[['01','Atención profesional'],['02','Insumos premium'],['03','Puntualidad absoluta'],['04','Menú personalizado'],['05','Equipo experto'],['06','Montaje impecable']].map(([number, label]) => <div key={number}><p className="font-mono text-[10px] text-[#d5a958]">{number}</p><p className="mt-3 text-sm text-[#e8e4dc]">{label}</p></div>)}</div></div></section>

    <section className="border-y border-white/8 bg-[#191816] px-5 py-24 md:px-10 lg:px-16"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow="El proceso" title="De la primera idea al brindis." /><div className="mt-12 grid gap-5 md:grid-cols-4">{[['01','Cuéntanos tu evento','Completa la solicitud con lo esencial.'],['02','Propuesta a medida','Recibes una cotización clara y sin letra pequeña.'],['03','Afinamos detalles','Diseñamos carta, logística y montaje.'],['04','Solo disfruta','Llegamos listos para hacer que ocurra.']].map(([number,title,text]) => <div key={number} className="border-t border-[#d5a958]/60 pt-5"><p className="font-mono text-xs text-[#d5a958]">{number}</p><h3 className="mt-6 text-sm font-bold">{title}</h3><p className="mt-3 text-xs leading-5 text-[#a7a39b]">{text}</p></div>)}</div></div></section>

    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16 lg:py-36"><div className="mb-12 flex items-end justify-between"><SectionTitle eyebrow="Voces de la noche" title="Experiencias que quedan." /><div className="hidden gap-1 text-[#d5a958] sm:flex">{[1,2,3,4,5].map((star) => <Star key={star} size={14} fill="currentColor" />)}</div></div><div className="grid gap-4 lg:grid-cols-3">{[['Camila R.','“La barra fue el corazón de nuestra boda. Todo, desde los sabores hasta el equipo, se sintió excepcional.”','Matrimonio · Barranco'],['Santiago M.','“Impecables y rápidos. Entendieron perfectamente el tono de nuestro lanzamiento de marca.”','Evento corporativo · Miraflores'],['Valeria G.','“Mis invitados siguen preguntando quién preparó esos cócteles. Fue el detalle que transformó la fiesta.”','Cumpleaños · San Isidro']].map(([name, quote, detail]) => <article key={name} className="border border-white/10 p-7"><Quote size={22} className="text-[#d5a958]" /><p className="font-display mt-6 text-xl leading-relaxed text-[#e5e1d9]">{quote}</p><div className="mt-8 border-t border-white/10 pt-4"><p className="text-xs font-bold">{name}</p><p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#89857e]">{detail}</p></div></article>)}</div></section>

    <section id="cotizar" className="grain bg-[#c79745] px-5 py-20 text-[#171512] md:px-10 lg:px-16 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="font-mono text-[10px] uppercase tracking-[.22em] text-[#62491f]">Comencemos a diseñar</p><h2 className="font-display mt-4 text-5xl leading-[1.02] sm:text-6xl">Tu próxima<br /><i>gran noche.</i></h2><p className="mt-6 max-w-sm text-sm leading-7 text-[#4f3d20]">Cuéntanos lo que imaginas. En pocos minutos tendrás una solicitud lista para enviar directamente por WhatsApp.</p><div className="mt-10 space-y-4 text-xs"><p className="flex items-center gap-3"><Clock3 size={16} /> Respondemos en menos de 24 horas</p><p className="flex items-center gap-3"><Sparkles size={16} /> Propuesta sin compromiso</p></div></div>
      <form onSubmit={sendQuote} className="grid gap-5 bg-[#f3efe6] p-6 sm:grid-cols-2 sm:p-8"><div className="sm:col-span-2"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#8c6a31]">Tus datos</p></div><FormField label="Nombre completo" name="name" value={form.name} onChange={updateForm} required placeholder="¿Cómo te llamas?" /><FormField label="Teléfono" name="phone" value={form.phone} onChange={updateForm} required type="tel" placeholder="999 999 999" /><FormField label="Correo electrónico" name="email" value={form.email} onChange={updateForm} required type="email" placeholder="tu@correo.com" /><SelectField label="Tipo de evento" name="event" value={form.event} onChange={updateForm} required options={['Matrimonio','Cumpleaños','Evento corporativo','Fiesta privada','Otro']} /><FormField label="Fecha del evento" name="date" value={form.date} onChange={updateForm} required type="date" /><FormField label="Hora estimada" name="time" value={form.time} onChange={updateForm} required type="time" /><FormField label="Ciudad o distrito" name="location" value={form.location} onChange={updateForm} required placeholder="Ej. Miraflores" /><SelectField label="Cantidad de invitados" name="guests" value={form.guests} onChange={updateForm} required options={['Menos de 30','30 a 50','50 a 100','100 a 200','Más de 200']} /><div className="sm:col-span-2"><SelectField label="Promoción de interés" name="pack" value={form.pack} onChange={updateForm} required options={packages.map((item) => item.name)} /></div><fieldset className="sm:col-span-2"><legend className="mb-3 text-xs font-bold">Cócteles de interés <span className="font-normal text-[#806330]">(selecciona los que quieras)</span></legend><div className="flex flex-wrap gap-2">{cocktails.map(({ name }) => <button type="button" onClick={() => selectCocktail(name)} aria-pressed={selectedCocktails.includes(name)} key={name} className={`border px-3 py-2 text-xs transition ${selectedCocktails.includes(name) ? 'border-[#171512] bg-[#171512] text-[#f3efe6]' : 'border-[#c6bca8] hover:border-[#171512]'}`}>{name}</button>)}</div></fieldset><div className="sm:col-span-2"><label className="mb-2 block text-xs font-bold" htmlFor="details">Comentarios o requerimientos especiales</label><textarea id="details" name="details" value={form.details} onChange={updateForm} rows="3" className="w-full resize-none border-b border-[#bdaF96] bg-transparent px-0 py-2 text-sm outline-none transition focus:border-[#171512]" placeholder="Cuéntanos los detalles que debemos saber..." /></div><button className="sm:col-span-2 flex items-center justify-center gap-3 bg-[#171512] px-5 py-4 text-xs font-bold uppercase tracking-[.13em] text-[#f7f2e8] transition hover:bg-[#3a3328]">Solicitar cotización por WhatsApp <Send size={15} /></button><p className="sm:col-span-2 text-center text-[10px] leading-4 text-[#806b46]">Al continuar, se abrirá WhatsApp con los datos de tu solicitud listos para enviar.</p></form>
    </div></section>

    <footer className="bg-[#10100f] px-5 py-10 md:px-10 lg:px-16"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-end"><div><a href="#inicio" className="font-display text-2xl">NOIR<span className="text-[#d5a958]">.</span> BAR</a><p className="mt-3 text-xs text-[#88837a]">Coctelería de autor para celebrar sin medida.</p></div><div className="flex items-center gap-5 text-[#d5a958]"><a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-[.16em] hover:text-[#f0d089]">Instagram</a><a href="#cotizar" className="font-mono text-[9px] uppercase tracking-[.16em]">Lima, Perú · 2026</a></div></div></footer>
  </main>
}

function FormField({ label, name, value, onChange, type = 'text', placeholder, required }) {
  return <div><label className="mb-2 block text-xs font-bold" htmlFor={name}>{label}</label><input id={name} name={name} value={value} onChange={onChange} type={type} placeholder={placeholder} required={required} className="w-full border-b border-[#bdaF96] bg-transparent px-0 py-2 text-sm outline-none transition focus:border-[#171512]" /></div>
}

function SelectField({ label, name, value, onChange, options, required }) {
  return <div><label className="mb-2 block text-xs font-bold" htmlFor={name}>{label}</label><select id={name} name={name} value={value} onChange={onChange} required={required} className="w-full border-b border-[#bdaF96] bg-transparent px-0 py-2 text-sm outline-none transition focus:border-[#171512]"><option value="" disabled>Selecciona una opción</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></div>
}

export default App
