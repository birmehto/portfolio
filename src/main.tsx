import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {useForm} from '@formspree/react'
import {PROJECTS,SKILLS,CONTACT_LINKS} from './data/content'
import {mount} from './engine'
import './index.css'

const work=location.pathname.replace(/\/$/,'')==='/projects'
function Model(){
 const canvas=useRef<HTMLCanvasElement>(null)
 const model=useRef<ReturnType<typeof mount>|null>(null)
 const [open,set]=useState(true)
 useEffect(()=>{model.current=mount(canvas.current!);return ()=>model.current?.dispose()},[])
 return <div className="machine"><canvas width="600" height="600" ref={canvas} tabIndex={0} aria-label="3D Flutter emblem. Drag or use arrow keys to rotate."/><div className="controls"><small>↔ Drag to rotate</small><button onClick={()=>{model.current?.toggle();set(!open)}}>{open?'− Collapse':'+ Expand'}</button></div></div>
}
function Gallery(){
 const [active,set]=useState('All')
 const groups=['All','Apps','Packages','Client work']
 const items=PROJECTS.map((p,i)=>({...p,group:groups[i<4?1:i<6?2:3]}))
 const shown=work?items.filter(p=>active==='All'||active===p.group):items.slice(0,4)
 return <section id="work"><div className="row"><h2>{work?'All projects':'Selected work'}<sup>{work?shown.length:'04'}</sup></h2>{!work&&<a href="/projects">All projects ↗</a>}</div>
 {work&&<div className="tabs">{groups.map(t=><button key={t} aria-pressed={t===active} onClick={()=>set(t)}>{t}</button>)}</div>}
 <div className="grid">{shown.map(p=><article key={p.id}>
 <div aria-hidden="true" className={'art '+p.id}>{p.id==='freedium'?<strong>Freedium<em>.</em></strong>:p.id==='promptlo'?<strong>✳ Promptlo</strong>:p.id==='jsonic'?<strong>{'{ }'} Jsonic</strong>:p.id==='kitmedia'?<strong>▶ KitMedia</strong>:<strong>{p.title}</strong>}</div>
 <small>{p.tags.map(t=>t.label).join(' / ')}</small><h3>{p.title}</h3><p>{p.description}</p>
 <div className="links">{p.links.map(l=><a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</div></article>)}</div>
 </section>
}
function Contact(){
 const [state,send]=useForm('mkolgkpb')
 return <section id="contact" className="grid"><div><small>Contact</small><h2>Let’s talk<em>.</em></h2>{CONTACT_LINKS.map(l=><a className="social" key={l.href} href={l.href}>{l.label} ↗</a>)}</div>
 {state.succeeded?<p role="status">Thanks, your message is on its way.</p>:<form onSubmit={send}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Message<textarea required name="message" rows={3}/></label>{state.errors&&<p role="alert">Couldn’t send. Try again or email me directly.</p>}<button disabled={state.submitting} className="cta">{state.submitting?'Sending…':'Send message ↗'}</button></form>}</section>
}
function App(){
 return <><header><a href="/" className="brand" aria-label="Bir Mehto home">bm<em>.</em></a><nav><a href="/projects" aria-current={work?'page':undefined}>Work</a><a href="/#about">About</a><a href="/#skills">Skills</a></nav><a className="outline" href="/#contact">Get in touch ↗</a></header>
 <main>{!work&&<div className="hero"><div><small><i/>Available for work</small><h1>Bir Mehto<em>.</em></h1><h3>Flutter Developer</h3><p>I build mobile and TV apps in Ahmedabad, India. My work spans offline readers, video players and tools for Flutter developers.</p><div className="links"><a className="cta" href="#work">View work ↓</a><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé ↗</a></div></div><Model/></div>}
 <Gallery/>
 {!work&&<><section id="about" className="grid"><h2>About me<em>.</em></h2><div><p>I’ve spent 3+ years building Flutter products for eight clients, from solar pump monitoring to restaurant displays. I work across the whole app, from the first screen and API integration to store releases.</p><p>Outside client work, I maintain open-source apps and packages, including Freedium and DropX.</p><h3>16+ apps shipped</h3></div></section>
 <section id="skills"><h2>Toolkit<em>.</em></h2>{['Mobile','State & data','Tools & design'].map((s,i)=><div className="skill" key={s}><h3>{s}</h3><p>{SKILLS.filter((_,j)=>[[0,1,3],[4,5,6,7,8],[2,9,10,11]][i].includes(j)).map(t=>t.name).join('  ·  ')}</p></div>)}</section></>}
 <Contact/></main><footer>© {new Date().getFullYear()} Bir Mehto<a href="#top">Back to top ↑</a></footer></>
}
document.title=work?'Projects | Bir Mehto':'Bir Mehto | Flutter Developer'
createRoot(document.getElementById('root')!).render(<App/>)
if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
