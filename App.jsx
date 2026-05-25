import { useState, useEffect, useRef } from 'react'

/* ── Image paths — imported so Vite bundles them ── */
import logoFull      from './logo-full.jpg'
import logoMono      from './logo-monogram.jpg'
import taglineLinear from './linear-tagline.jpg'
import imgVisionA    from './vision-aligned.jpg'
import imgValueA     from './value-assured.jpg'

/* ─────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ─────────────────────────────────────────
   Navbar
───────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'About',      href: '#about' },
    { label: 'Services',   href: '#services' },
    { label: 'Scheduling', href: '#scheduling' },
    { label: 'Approach',   href: '#approach' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Contact',    href: '#contact' },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      height: '76px',
      padding: '0 56px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'background .5s, border-color .5s, backdrop-filter .5s',
      background:    scrolled ? 'rgba(8,8,8,.96)'       : 'transparent',
      borderBottom:  scrolled ? '1px solid rgba(255,255,255,.07)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
    }}>
      {/* Full logo */}
      <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <img
          src={logoFull}
          alt="Provara"
          style={{
            height: '32px',
            width: 'auto',
            objectFit: 'contain',
            /* logo has white bg — invert on dark header */
            filter: 'invert(1) brightness(1.05)',
          }}
        />
      </a>

      {/* Desktop nav */}
      <nav className="hide-mob" style={{ display: 'flex', alignItems: 'center', gap: '38px' }}>
        {links.map(l => <a key={l.label} href={l.href} className="nl">{l.label}</a>)}
      </nav>

      <a href="#contact" className="btn-solid hide-mob"
        style={{ padding: '11px 26px', fontSize: '10px' }}>
        Schedule Consultation
      </a>

      {/* Burger */}
      <button className="show-mob"
        onClick={() => setOpen(!open)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', flexDirection: 'column', gap: '5px' }}
        aria-label="Menu">
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '22px', height: '1px',
            background: 'var(--bone)', transition: 'all .3s',
            transform: open && i===0 ? 'rotate(45deg) translate(4px,4px)'
                     : open && i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: open && i===1 ? 0 : 1,
          }} />
        ))}
      </button>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, top: '76px',
          background: 'rgba(8,8,8,.97)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '36px',
          zIndex: 199,
        }}>
          {links.map(l => (
            <a key={l.label} href={l.href} className="nl"
               style={{ fontSize: '16px', letterSpacing: '.2em' }}
               onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn-solid" onClick={() => setOpen(false)}>
            Schedule Consultation
          </a>
        </div>
      )}
    </header>
  )
}

/* ─────────────────────────────────────────
   Hero
───────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: 'var(--black)',
    }}>
      {/* Architectural grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px)
        `,
        backgroundSize: '72px 72px',
      }} />

      {/* Giant monogram bg — using actual image, made very faint */}
      <div className="vapulse" style={{
        position: 'absolute',
        right: '-4%', top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
        width: '55vw',
        maxWidth: '720px',
      }}>
        <img
          src={logoMono}
          alt=""
          aria-hidden="true"
          style={{
            width: '100%',
            filter: 'invert(55%) sepia(60%) saturate(500%) hue-rotate(5deg) brightness(.55)',
            opacity: 0.18,
          }}
        />
      </div>

      {/* Left amber accent bar */}
      <div style={{
        position: 'absolute', left: 0, top: '18%', bottom: '18%',
        width: '2px',
        background: 'linear-gradient(to bottom, transparent, var(--amber) 40%, var(--amber) 60%, transparent)',
        opacity: .35,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, padding: 'clamp(100px,14vw,140px) clamp(28px,6vw,80px) 80px' }}>

        {/* Eyebrow */}
        <div className="ha1" style={{
          display: 'flex', alignItems: 'center', gap: '14px',
          marginBottom: '44px',
        }}>
          <span style={{ display:'block', width:'32px', height:'1px', background:'var(--amber)' }} />
          <span style={{
            fontFamily: 'var(--sans)', fontWeight: 500,
            fontSize: '10px', letterSpacing: '.28em',
            textTransform: 'uppercase', color: 'var(--silk)',
          }}>
            Vision Aligned &nbsp;·&nbsp; Value Assured
          </span>
        </div>

        {/* Headline */}
        <h1 style={{ margin: '0 0 28px', maxWidth: '820px' }}>
          <div className="ha2 display" style={{ fontSize: 'clamp(48px,6.5vw,88px)', color: 'var(--white)' }}>
            Strategic
          </div>
          <div className="ha3 display" style={{
            fontSize: 'clamp(48px,6.5vw,88px)',
            color: 'var(--amber)',
            fontStyle: 'italic',
          }}>
            Construction
          </div>
          <div className="ha4 display" style={{ fontSize: 'clamp(48px,6.5vw,88px)', color: 'var(--white)' }}>
            Leadership.
          </div>
        </h1>

        {/* Animated rule */}
        <div className="hline" style={{
          width: '72px', height: '1px',
          background: 'var(--amber)',
          marginBottom: '30px',
        }} />

        {/* Sub */}
        <p className="ha5" style={{
          fontFamily: 'var(--body)', fontWeight: 300,
          fontSize: 'clamp(15px,1.5vw,18px)',
          lineHeight: 1.85, color: 'var(--silk)',
          maxWidth: '540px', marginBottom: '50px',
        }}>
          Construction management, CPM scheduling, owner's representation,
          and development advisory — for projects that cannot afford failure.
        </p>

        {/* CTAs */}
        <div className="ha6" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-solid">
            Schedule Consultation <span>→</span>
          </a>
          <a href="#services" className="btn-outline">
            View Services
          </a>
        </div>

        {/* Brand badge images */}
        <div className="ha6" style={{
          display: 'flex', gap: '20px', marginTop: '56px',
          flexWrap: 'wrap', alignItems: 'center',
        }}>
          <img src={imgVisionA} alt="Vision Aligned"
            style={{ height: '72px', width: 'auto', objectFit: 'contain' }} />
          <img src={imgValueA} alt="Value Assured"
            style={{ height: '72px', width: 'auto', objectFit: 'contain' }} />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="sbounce" style={{
        position: 'absolute', bottom: '36px', left: 'clamp(28px,6vw,80px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
      }}>
        <div style={{ width:'1px', height:'44px', background:'linear-gradient(to bottom, transparent, var(--mid))' }} />
        <div style={{ width:'4px', height:'4px', borderRadius:'50%', background:'var(--mid)' }} />
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Tagline Strip
───────────────────────────────────────── */
function TaglineStrip() {
  return (
    <div style={{
      background: 'var(--charcoal)',
      borderTop: '1px solid rgba(255,255,255,.06)',
      borderBottom: '1px solid rgba(255,255,255,.06)',
      padding: '18px 0',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 clamp(28px,6vw,80px)',
      }}>
        <img
          src={taglineLinear}
          alt="VA · Vision Aligned"
          style={{
            height: '28px', width: 'auto', objectFit: 'contain',
            filter: 'invert(1) brightness(.7)',
            opacity: .7,
          }}
        />
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   About
───────────────────────────────────────── */
function About() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="about" style={{ background: 'var(--ink)', padding: 'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(48px,8vw,100px)', alignItems:'center' }}>

        {/* Left */}
        <div ref={r1} className="reveal">
          {/* Monogram featured large */}
          <div style={{ position:'relative', marginBottom:'48px', display:'inline-block' }}>
            <img
              src={logoMono}
              alt="VA"
              style={{
                width: 'clamp(100px,12vw,160px)',
                objectFit: 'contain',
                filter: 'invert(55%) sepia(80%) saturate(600%) hue-rotate(5deg) brightness(.85)',
              }}
            />
            {/* Corner frame decoration */}
            <div style={{
              position:'absolute', bottom:'-14px', right:'-14px',
              width:'70px', height:'70px',
              border:'1px solid rgba(200,121,10,.22)',
              pointerEvents:'none',
            }} />
          </div>

          <span className="sec-label">About Provara</span>

          <h2 className="display" style={{ fontSize:'clamp(34px,3.8vw,54px)', color:'var(--white)', marginBottom:'24px' }}>
            Built on precision.<br />
            <em style={{ color:'var(--amber)' }}>Delivered with authority.</em>
          </h2>

          {/* Vision + Value badges */}
          <div style={{ display:'flex', gap:'20px', marginTop:'36px', flexWrap:'wrap' }}>
            <img src={imgVisionA} alt="Vision Aligned"
              style={{ height:'80px', width:'auto', objectFit:'contain' }} />
            <img src={imgValueA} alt="Value Assured"
              style={{ height:'80px', width:'auto', objectFit:'contain' }} />
          </div>

          <blockquote style={{
            marginTop:'40px',
            padding:'22px 0 22px 22px',
            borderLeft:'2px solid var(--amber)',
          }}>
            <p style={{
              fontFamily:'var(--serif)', fontStyle:'italic',
              fontWeight:400, fontSize:'clamp(16px,1.6vw,20px)',
              lineHeight:1.75, color:'var(--bone)', margin:0,
            }}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
          </blockquote>
        </div>

        {/* Right */}
        <div ref={r2} className="reveal d2">
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'16px', lineHeight:2, color:'var(--silk)', marginBottom:'28px' }}>
            Provara was founded to fill the gap between owners who need results
            and construction teams that need direction. We bring owner-side
            leadership, systems thinking, and field-level accountability to
            every engagement — from pre-development through closeout.
          </p>
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'16px', lineHeight:2, color:'var(--silk)', marginBottom:'48px' }}>
            Every project we touch benefits from a disciplined framework:
            rigorous CPM scheduling, proactive risk management, ironclad
            documentation, and an unwavering commitment to the owner's
            interests at every decision point.
          </p>

          {/* Credentials */}
          <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
            {[
              { code:'PMP',  desc:'Project Management Professional' },
              { code:'CCM',  desc:'Certified Construction Manager' },
              { code:'OAC',  desc:"Owner's Representative · Multi-State" },
              { code:'CPM',  desc:'Scheduling & Capital Project Controls' },
            ].map(c => (
              <div key={c.code} style={{ display:'flex', alignItems:'center', gap:'18px' }}>
                <div style={{
                  flexShrink:0, width:'44px', height:'30px',
                  border:'1px solid rgba(200,121,10,.4)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:'var(--sans)', fontWeight:700,
                  fontSize:'10px', letterSpacing:'.1em',
                  color:'var(--amber)',
                }}>
                  {c.code}
                </div>
                <span style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'13px', letterSpacing:'.04em', color:'var(--mid)' }}>
                  {c.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Services
───────────────────────────────────────── */
const SERVICES = [
  { n:'01', title:"Owner's Representation",    body:"Independent owner-side advocacy throughout design, procurement, and construction. Your interests protected at every decision point." },
  { n:'02', title:'Construction Management',   body:"Hands-on oversight: contractor coordination, schedule control, quality assurance, and cost management from groundbreaking through closeout." },
  { n:'03', title:'Capital Project Advisory',  body:"Strategic guidance on delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments." },
  { n:'04', title:'Development Consulting',    body:"Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development." },
  { n:'05', title:'Facilities & Asset Strategy', body:"Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time." },
  { n:'06', title:'Due Diligence & Risk Oversight', body:"Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure." },
  { n:'07', title:'Program Management',        body:"Enterprise-level oversight of multi-site, multi-phase programs with standardized reporting, governance, and controls." },
  { n:'08', title:'Contractor Coordination',   body:"Structured coordination frameworks, RFI and submittal management, and interface management across multiple trade contractors." },
]

function Services() {
  const rHead = useReveal()
  return (
    <section id="services" style={{ background:'var(--black)', padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ marginBottom:'72px' }}>
          <span className="sec-label">What We Do</span>
          <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,62px)', color:'var(--white)', maxWidth:'560px' }}>
            Services built for<br />
            <em style={{ color:'var(--amber)' }}>owners who demand more.</em>
          </h2>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))',
          border:'1px solid rgba(255,255,255,.06)',
          gap:'1px',
          background:'rgba(255,255,255,.06)',
        }}>
          {SERVICES.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.n} ref={r} className={`reveal d${Math.min((i%4)+1,5)} svc-card`}
                style={{ background:'var(--black)' }}>
                <div style={{
                  fontFamily:'var(--serif)', fontStyle:'italic',
                  fontWeight:300, fontSize:'13px',
                  color:'var(--amber)', marginBottom:'18px', letterSpacing:'.04em',
                }}>
                  {s.n}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.6vw,22px)',
                  color:'var(--white)', lineHeight:1.3,
                  marginBottom:'14px',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--body)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Scheduling — Featured Service
───────────────────────────────────────── */
const SCHED_ITEMS = [
  {
    code: 'CPM',
    title: 'CPM Schedule Development',
    body: "Baseline schedules built to the Critical Path Method — activity-sequenced, resource-loaded, and structured to withstand owner, lender, and contractor scrutiny.",
  },
  {
    code: 'P6',
    title: 'Primavera P6 & MS Project',
    body: "Expert delivery in both major platforms. We build schedules your team can actually use in the field and your PM can defend in a review meeting.",
  },
  {
    code: 'UPD',
    title: 'Schedule Updates & Maintenance',
    body: "Systematic monthly and periodic updates with variance analysis, look-ahead windows, and clear narrative reporting for owners and lenders.",
  },
  {
    code: 'DEL',
    title: 'Delay Analysis & Claims Support',
    body: "Forensic schedule analysis, time impact assessments, and contemporaneous documentation that protects your position in disputes and claims.",
  },
  {
    code: 'REC',
    title: 'Recovery Scheduling',
    body: "When a project falls behind, we identify the critical path bottlenecks, model recovery scenarios, and build executable acceleration plans.",
  },
  {
    code: 'OWN',
    title: "Owner's Schedule Review",
    body: "Independent review and audit of contractor-submitted schedules — identifying gaps, logic errors, and unrealistic durations before they become problems.",
  },
]

function Scheduling() {
  const rHead = useReveal()
  return (
    <section id="scheduling" style={{
      background:'var(--charcoal)',
      padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)',
    }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        {/* Header — full width editorial layout */}
        <div ref={rHead} className="reveal" style={{ marginBottom:'80px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(32px,6vw,80px)', alignItems:'end' }}>
            <div>
              <span className="sec-label">Scheduling Services</span>
              <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,62px)', color:'var(--white)' }}>
                Schedules that<br />
                <em style={{ color:'var(--amber)' }}>survive scrutiny.</em>
              </h2>
            </div>
            <div>
              <p style={{
                fontFamily:'var(--body)', fontWeight:300,
                fontSize:'16px', lineHeight:2,
                color:'var(--silk)',
              }}>
                Most construction schedules are built to satisfy a contract clause,
                not to manage a project. Provara builds CPM schedules that are
                field-executable, legally defensible, and genuinely useful —
                from bid phase through substantial completion.
              </p>
              <a href="#contact" className="btn-solid" style={{ marginTop:'28px', display:'inline-flex' }}>
                Discuss Your Schedule →
              </a>
            </div>
          </div>
        </div>

        {/* Scheduling cards */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))',
          gap:'2px',
          background:'rgba(255,255,255,.04)',
          border:'1px solid rgba(255,255,255,.06)',
        }}>
          {SCHED_ITEMS.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.code} ref={r} className={`reveal d${Math.min((i%3)+1,5)}`}
                style={{
                  padding:'44px 40px',
                  background:'var(--charcoal)',
                  borderTop:'2px solid transparent',
                  transition:'border-color .4s, background .4s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderTopColor = 'var(--amber)'
                  e.currentTarget.style.background = 'rgba(200,121,10,.04)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderTopColor = 'transparent'
                  e.currentTarget.style.background = 'var(--charcoal)'
                }}
              >
                {/* Code badge */}
                <div style={{
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  padding:'4px 10px',
                  border:'1px solid rgba(200,121,10,.35)',
                  fontFamily:'var(--sans)', fontWeight:700,
                  fontSize:'9px', letterSpacing:'.18em',
                  color:'var(--amber)',
                  marginBottom:'20px',
                }}>
                  {s.code}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.6vw,21px)',
                  color:'var(--white)', lineHeight:1.3,
                  marginBottom:'14px',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--body)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>

        {/* Bottom callout */}
        <div className="reveal" ref={useReveal()} style={{
          marginTop:'2px',
          padding:'36px 40px',
          background:'rgba(200,121,10,.08)',
          border:'1px solid rgba(200,121,10,.2)',
          borderTop:'2px solid var(--amber)',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          flexWrap:'wrap', gap:'24px',
        }}>
          <div>
            <div style={{
              fontFamily:'var(--sans)', fontWeight:700,
              fontSize:'10px', letterSpacing:'.22em', textTransform:'uppercase',
              color:'var(--amber)', marginBottom:'8px',
            }}>
              Scheduling Deliverable
            </div>
            <p style={{
              fontFamily:'var(--serif)', fontWeight:400,
              fontSize:'clamp(16px,1.6vw,20px)',
              color:'var(--bone)', margin:0,
            }}>
              Every schedule comes with a written narrative, logic summary,
              and a critical path explanation in plain English —
              not just a Gantt chart.
            </p>
          </div>
          <a href="#contact" className="btn-solid" style={{ flexShrink:0 }}>
            Get a Schedule Quote →
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Approach
───────────────────────────────────────── */
const STEPS = [
  { n:'01', title:'Align Before You Build',    body:"Every engagement starts with a diagnostic — scope, risk, team capability, and owner objectives. Misalignment at the start compounds exponentially in the field." },
  { n:'02', title:'Build Defensible Systems',  body:"We install reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout the project." },
  { n:'03', title:'Close the Gaps',            body:"Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes or claims." },
  { n:'04', title:'Deliver With Accountability', body:"We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the standard we hold ourselves to." },
]

function Approach() {
  const rHead = useReveal()
  return (
    <section id="approach" style={{ background:'var(--ink)', padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ marginBottom:'72px' }}>
          <span className="sec-label">Our Approach</span>
          <h2 className="display" style={{ fontSize:'clamp(34px,4.2vw,62px)', color:'var(--white)' }}>
            Execution without<br />
            <em style={{ color:'var(--amber)' }}>blind spots.</em>
          </h2>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:'2px', background:'rgba(255,255,255,.04)' }}>
          {STEPS.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s.n} ref={r} className={`reveal d${i+1}`}
                style={{
                  padding:'48px 40px',
                  background:'var(--ink)',
                  borderTop:'2px solid transparent',
                  transition:'border-color .4s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderTopColor = 'var(--amber)'}
                onMouseLeave={e => e.currentTarget.style.borderTopColor = 'transparent'}
              >
                <div style={{
                  fontFamily:'var(--serif)', fontStyle:'italic',
                  fontSize:'52px', fontWeight:300,
                  color:'rgba(200,121,10,.18)', lineHeight:1,
                  marginBottom:'22px',
                }}>
                  {s.n}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.6vw,22px)',
                  color:'var(--white)', marginBottom:'14px', lineHeight:1.3,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontFamily:'var(--body)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:0,
                }}>
                  {s.body}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Sectors
───────────────────────────────────────── */
function Sectors() {
  const rHead = useReveal()
  const sectors = [
    'Commercial Construction',
    'Self Storage Development',
    'Capital Projects',
    'Healthcare Facilities',
    'Institutional & Education',
    'Mixed-Use Development',
    'Industrial & Logistics',
    "Owner's Representation",
    'Investment Due Diligence',
    'Ground-Up Development',
  ]
  return (
    <section style={{ background:'var(--black)', padding:'clamp(80px,10vw,120px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'56px', flexWrap:'wrap', gap:'24px' }}>
          <div>
            <span className="sec-label">Sectors</span>
            <h2 className="display" style={{ fontSize:'clamp(32px,3.8vw,52px)', color:'var(--white)', margin:0 }}>
              Who we serve.
            </h2>
          </div>
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'14px', lineHeight:1.9, color:'var(--mid)', maxWidth:'360px', margin:0 }}>
            Provara works with owners, developers, GCs, subcontractors,
            and institutional investors across complex project types.
          </p>
        </div>

        <div style={{ display:'flex', flexWrap:'wrap', gap:'2px' }}>
          {sectors.map((s, i) => {
            const r = useReveal()
            return (
              <div key={s} ref={r} className={`reveal d${(i%5)+1}`}
                style={{
                  padding:'16px 30px',
                  border:'1px solid rgba(255,255,255,.07)',
                  fontFamily:'var(--serif)', fontWeight:400,
                  fontSize:'clamp(14px,1.3vw,17px)',
                  color:'var(--silk)', letterSpacing:'.04em',
                  transition:'color .3s, border-color .3s, background .3s',
                  cursor:'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--white)'
                  e.currentTarget.style.borderColor = 'rgba(200,121,10,.38)'
                  e.currentTarget.style.background = 'rgba(200,121,10,.05)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--silk)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,.07)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {s}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Leadership
───────────────────────────────────────── */
function Leadership() {
  const r1 = useReveal(), r2 = useReveal()
  return (
    <section id="leadership" style={{ background:'var(--charcoal)', padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(48px,8vw,100px)', alignItems:'start' }}>

        {/* Portrait placeholder */}
        <div ref={r1} className="reveal">
          <div style={{
            position:'relative',
            aspectRatio:'4/5',
            maxWidth:'420px',
            background:'var(--stone)',
            border:'1px solid rgba(255,255,255,.06)',
            display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center',
            overflow:'hidden',
          }}>
            <img
              src={logoMono}
              alt=""
              style={{
                width:'45%', objectFit:'contain',
                filter:'invert(55%) sepia(70%) saturate(500%) hue-rotate(5deg) brightness(.6)',
                opacity:.2,
              }}
            />
            <p style={{
              position:'absolute', bottom:'20px',
              fontFamily:'var(--sans)', fontWeight:400,
              fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase',
              color:'var(--mid)',
            }}>
              Professional portrait — coming soon
            </p>
            <div style={{ position:'absolute', top:0, right:0, width:'60px', height:'60px', borderTop:'2px solid var(--amber)', borderRight:'2px solid var(--amber)', opacity:.35 }} />
            <div style={{ position:'absolute', bottom:0, left:0, width:'60px', height:'60px', borderBottom:'2px solid var(--amber)', borderLeft:'2px solid var(--amber)', opacity:.35 }} />
          </div>
        </div>

        {/* Bio */}
        <div ref={r2} className="reveal d2">
          <span className="sec-label">Leadership</span>
          <h2 className="display" style={{ fontSize:'clamp(30px,3.2vw,46px)', color:'var(--white)', marginBottom:'8px' }}>
            The Founder
          </h2>
          <div style={{
            fontFamily:'var(--serif)', fontStyle:'italic',
            fontSize:'17px', color:'var(--amber)',
            letterSpacing:'.05em', marginBottom:'36px',
          }}>
            Principal · Owner's Representative
          </div>

          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--silk)', marginBottom:'24px' }}>
            Provara's founder brings deep owner-side construction leadership
            across commercial, healthcare, institutional, and development
            sectors. With credentials as a PMP and CCM, and a career built
            leading capital projects and CPM scheduling programs across
            multiple states, the firm was created to give owners the
            strategic and operational firepower typically reserved for
            large program managers — without the overhead.
          </p>
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--silk)', marginBottom:'44px' }}>
            The approach is direct, documentation-driven, and relentlessly
            focused on delivering the owner's objectives — not managing
            the relationship between contractors.
          </p>

          <div style={{ display:'flex', flexDirection:'column' }}>
            {[
              { label:'Foundation',   detail:'Owner-side PM · Capital programs · Scheduling' },
              { label:'Credentials',  detail:'PMP · CCM · Certified Construction Manager' },
              { label:'Scheduling',   detail:'CPM · P6 · MS Project · Delay Analysis' },
              { label:'Sectors',      detail:'Commercial · Healthcare · Self Storage · Facilities' },
              { label:'Reach',        detail:'Multi-state project leadership' },
            ].map((m, i) => (
              <div key={m.label} style={{
                display:'flex', gap:'20px',
                padding:'14px 0',
                borderTop: i === 0 ? '1px solid rgba(255,255,255,.08)' : 'none',
                borderBottom:'1px solid rgba(255,255,255,.08)',
              }}>
                <div style={{
                  fontFamily:'var(--sans)', fontWeight:600,
                  fontSize:'9px', letterSpacing:'.18em', textTransform:'uppercase',
                  color:'var(--amber)', minWidth:'88px', paddingTop:'2px',
                }}>
                  {m.label}
                </div>
                <div style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'13px', color:'var(--mid)', letterSpacing:'.04em' }}>
                  {m.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Insights
───────────────────────────────────────── */
const INSIGHTS = [
  {
    tag:'Scheduling',
    title:'Why Most Construction Schedules Fail Before They Start',
    excerpt:"The baseline schedule is the most important document on a construction project — and the most commonly misused. Here is what owners should demand.",
  },
  {
    tag:'Owner Advisory',
    title:'Why Most Owners Lose Before Construction Starts',
    excerpt:"The decisions made in pre-development determine 80% of project outcomes. Most owners discover this only when change orders arrive.",
  },
  {
    tag:'Risk Management',
    title:'The Gap Between Contract and Execution',
    excerpt:"A well-written contract does not guarantee a well-managed project. Understanding where accountability actually lives is the real work.",
  },
]

function Insights() {
  const rHead = useReveal()
  return (
    <section style={{ background:'var(--black)', padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        <div ref={rHead} className="reveal" style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'72px', flexWrap:'wrap', gap:'24px' }}>
          <div>
            <span className="sec-label">Insights</span>
            <h2 className="display" style={{ fontSize:'clamp(32px,3.8vw,52px)', color:'var(--white)', margin:0 }}>
              Thinking out loud.
            </h2>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px,1fr))', gap:'2px', background:'rgba(255,255,255,.04)' }}>
          {INSIGHTS.map((ins, i) => {
            const r = useReveal()
            return (
              <div key={ins.title} ref={r} className={`reveal d${i+1}`}
                style={{
                  padding:'48px 40px',
                  background:'var(--black)',
                  transition:'background .4s, border-top-color .4s',
                  borderTop:'2px solid transparent',
                  cursor:'pointer',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(200,121,10,.04)'
                  e.currentTarget.style.borderTopColor = 'var(--amber)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--black)'
                  e.currentTarget.style.borderTopColor = 'transparent'
                }}
              >
                <div style={{
                  display:'inline-block',
                  padding:'4px 10px',
                  border:'1px solid rgba(200,121,10,.3)',
                  fontFamily:'var(--sans)', fontWeight:600,
                  fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase',
                  color:'var(--amber)', marginBottom:'22px',
                }}>
                  {ins.tag}
                </div>
                <h3 style={{
                  fontFamily:'var(--serif)', fontWeight:500,
                  fontSize:'clamp(18px,1.6vw,22px)',
                  color:'var(--white)', lineHeight:1.35,
                  marginBottom:'14px',
                }}>
                  {ins.title}
                </h3>
                <p style={{
                  fontFamily:'var(--body)', fontWeight:300,
                  fontSize:'14px', lineHeight:1.9,
                  color:'var(--mid)', margin:'0 0 28px',
                }}>
                  {ins.excerpt}
                </p>
                <div style={{
                  fontFamily:'var(--sans)', fontWeight:600,
                  fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase',
                  color:'var(--amber)',
                }}>
                  Read Article →
                </div>
              </div>
            )
          })}
        </div>

        <p style={{
          fontFamily:'var(--body)', fontWeight:300,
          fontSize:'11px', color:'var(--stone)',
          marginTop:'20px', fontStyle:'italic',
        }}>
          Placeholder articles for content structure. Replace with published content before launch.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Contact
───────────────────────────────────────── */
function Contact() {
  const r1 = useReveal(), r2 = useReveal()
  const [form, setForm] = useState({ name:'', company:'', service:'', message:'' })
  const [sent, setSent] = useState(false)

  const submit = e => {
    e.preventDefault()
    const sub  = encodeURIComponent(`Provara Inquiry — ${form.name} · ${form.company}`)
    const body = encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nService Interest: ${form.service}\n\n${form.message}`)
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }

  const fi = {
    width:'100%',
    background:'rgba(255,255,255,.05)',
    border:'1px solid rgba(255,255,255,.1)',
    padding:'13px 16px',
    fontFamily:'var(--body)', fontWeight:300,
    fontSize:'14px', color:'var(--bone)',
    outline:'none',
    transition:'border-color .3s',
  }
  const label = {
    fontFamily:'var(--sans)', fontWeight:500,
    fontSize:'9px', letterSpacing:'.2em',
    textTransform:'uppercase', color:'var(--mid)',
    display:'block', marginBottom:'7px',
  }

  return (
    <section id="contact" style={{ background:'var(--ink)', padding:'clamp(80px,10vw,140px) clamp(28px,6vw,80px)' }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(48px,8vw,100px)', alignItems:'start' }}>

        {/* Left */}
        <div ref={r1} className="reveal">
          <span className="sec-label">Contact</span>
          <h2 className="display" style={{ fontSize:'clamp(36px,4.5vw,64px)', color:'var(--white)', marginBottom:'28px' }}>
            Bring control<br />
            back to the<br />
            <em style={{ color:'var(--amber)' }}>project.</em>
          </h2>
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'15px', lineHeight:2, color:'var(--mid)', marginBottom:'52px' }}>
            Tell us about your project. We respond within one business day
            with an honest assessment of where we can add value.
          </p>

          <div style={{ marginBottom:'32px' }}>
            <div style={{ fontFamily:'var(--sans)', fontWeight:500, fontSize:'9px', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--amber)', marginBottom:'8px' }}>
              Email
            </div>
            <a href="mailto:info@provarausa.com"
              style={{ fontFamily:'var(--serif)', fontWeight:400, fontSize:'19px', color:'var(--bone)', textDecoration:'none', transition:'color .3s' }}
              onMouseEnter={e => e.currentTarget.style.color='var(--amber)'}
              onMouseLeave={e => e.currentTarget.style.color='var(--bone)'}
            >
              info@provarausa.com
            </a>
          </div>

          {/* Tagline block */}
          <div style={{
            padding:'22px 24px',
            borderLeft:'2px solid var(--amber)',
            background:'rgba(200,121,10,.04)',
          }}>
            <img src={taglineLinear} alt="VA · Vision Aligned"
              style={{
                height:'22px', width:'auto', objectFit:'contain',
                filter:'invert(55%) sepia(70%) saturate(500%) hue-rotate(5deg) brightness(.9)',
                display:'block', marginBottom:'14px',
              }}
            />
            <div style={{
              fontFamily:'var(--serif)', fontStyle:'italic',
              fontWeight:300, fontSize:'17px',
              color:'var(--bone)', lineHeight:1.7,
            }}>
              Vision Aligned.<br />
              <span style={{ color:'var(--amber)' }}>Value Assured.</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div ref={r2} className="reveal d2">
          {sent ? (
            <div style={{
              padding:'56px 40px', textAlign:'center',
              border:'1px solid rgba(200,121,10,.3)',
              background:'rgba(200,121,10,.04)',
            }}>
              <img src={logoMono} alt=""
                style={{ height:'52px', objectFit:'contain',
                  filter:'invert(55%) sepia(80%) saturate(600%) hue-rotate(5deg) brightness(.85)',
                  marginBottom:'22px',
                }} />
              <h3 style={{ fontFamily:'var(--serif)', fontWeight:400, fontSize:'28px', color:'var(--white)', marginBottom:'12px' }}>
                Email draft ready.
              </h3>
              <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'14px', color:'var(--mid)', marginBottom:'24px' }}>
                Your email client has opened. Send when ready —
                we will respond within one business day.
              </p>
              <button onClick={() => setSent(false)} style={{ ...fi, width:'auto', padding:'10px 24px', cursor:'pointer' }}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
                <div>
                  <label style={label}>Name</label>
                  <input required type="text" placeholder="Jane Smith"
                    value={form.name} onChange={e => setForm({...form, name:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderColor='var(--amber)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                  />
                </div>
                <div>
                  <label style={label}>Company</label>
                  <input type="text" placeholder="Organization"
                    value={form.company} onChange={e => setForm({...form, company:e.target.value})}
                    style={fi}
                    onFocus={e => e.target.style.borderColor='var(--amber)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                  />
                </div>
              </div>

              <div>
                <label style={label}>Service Interest</label>
                <select value={form.service} onChange={e => setForm({...form, service:e.target.value})}
                  style={{ ...fi, appearance:'none', cursor:'pointer' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                >
                  <option value="">Select a service...</option>
                  <option>CPM Scheduling</option>
                  <option>Owner's Representation</option>
                  <option>Construction Management</option>
                  <option>Capital Project Advisory</option>
                  <option>Development Consulting</option>
                  <option>Due Diligence &amp; Risk Oversight</option>
                  <option>Program Management</option>
                  <option>Delay Analysis &amp; Claims</option>
                  <option>Other / Multiple</option>
                </select>
              </div>

              <div>
                <label style={label}>Project Description</label>
                <textarea required rows={6}
                  placeholder="Tell us about your project, timeline, and where you need support..."
                  value={form.message} onChange={e => setForm({...form, message:e.target.value})}
                  style={{ ...fi, resize:'vertical', minHeight:'140px' }}
                  onFocus={e => e.target.style.borderColor='var(--amber)'}
                  onBlur={e => e.target.style.borderColor='rgba(255,255,255,.1)'}
                />
              </div>

              <button type="submit" className="btn-solid"
                style={{ width:'100%', justifyContent:'center', fontSize:'11px' }}>
                Send Inquiry →
              </button>
              <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'11px', color:'var(--stone)', textAlign:'center', letterSpacing:'.04em' }}>
                Opens your email client · We respond within one business day
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Footer
───────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background:'var(--black)',
      borderTop:'1px solid rgba(255,255,255,.06)',
      padding:'clamp(48px,6vw,80px) clamp(28px,6vw,80px) 40px',
    }}>
      <div style={{ maxWidth:'1280px', margin:'0 auto' }}>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'48px', marginBottom:'60px' }}>

          {/* Brand */}
          <div>
            <img src={logoFull} alt="Provara"
              style={{
                height:'28px', width:'auto', objectFit:'contain',
                filter:'invert(1) brightness(1)',
                marginBottom:'16px', display:'block',
              }}
            />
            <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:300, fontSize:'15px', color:'var(--mid)', maxWidth:'200px', lineHeight:1.7 }}>
              Vision Aligned.<br />Value Assured.
            </p>
          </div>

          {/* Links */}
          <div style={{ display:'flex', gap:'clamp(40px,6vw,80px)', flexWrap:'wrap' }}>
            {[
              { head:'Company',  items:[['About','#about'],['Leadership','#leadership'],['Approach','#approach']] },
              { head:'Services', items:[['Scheduling','#scheduling'],["Owner's Rep",'#services'],['Construction Mgmt','#services'],['Capital Advisory','#services']] },
              { head:'Connect',  items:[['info@provarausa.com','mailto:info@provarausa.com'],['LinkedIn','https://linkedin.com']] },
            ].map(col => (
              <div key={col.head}>
                <div style={{ fontFamily:'var(--sans)', fontWeight:600, fontSize:'9px', letterSpacing:'.25em', textTransform:'uppercase', color:'var(--amber)', marginBottom:'18px' }}>
                  {col.head}
                </div>
                {col.items.map(([lbl, href]) => (
                  <a key={lbl} href={href}
                    style={{ display:'block', fontFamily:'var(--body)', fontWeight:300, fontSize:'13px', color:'var(--mid)', textDecoration:'none', marginBottom:'11px', letterSpacing:'.04em', transition:'color .3s' }}
                    onMouseEnter={e => e.currentTarget.style.color='var(--bone)'}
                    onMouseLeave={e => e.currentTarget.style.color='var(--mid)'}
                    {...(href.startsWith('http') ? { target:'_blank', rel:'noopener noreferrer' } : {})}
                  >
                    {lbl}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop:'1px solid rgba(255,255,255,.06)',
          paddingTop:'24px',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          flexWrap:'wrap', gap:'16px',
        }}>
          <p style={{ fontFamily:'var(--body)', fontWeight:300, fontSize:'11px', letterSpacing:'.08em', color:'var(--stone)', margin:0 }}>
            © {new Date().getFullYear()} Provara. All rights reserved.
          </p>
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <img src={logoMono} alt="VA"
              style={{ height:'16px', objectFit:'contain',
                filter:'invert(55%) sepia(70%) saturate(400%) hue-rotate(5deg) brightness(.7)',
                opacity:.5,
              }}
            />
            <span style={{ fontFamily:'var(--sans)', fontWeight:400, fontSize:'9px', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--stone)' }}>
              Vision Aligned · Value Assured
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   App
───────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TaglineStrip />
      <About />
      <Services />
      <Scheduling />
      <Approach />
      <Sectors />
      <Leadership />
      <Insights />
      <Contact />
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
        select option { background: #1a1a1a; color: #e2ddd8; }
      `}</style>
    </>
  )
}
