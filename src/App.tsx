import { useEffect, useMemo, useState } from 'react'
import { Activity, Atom, BookOpen, Check, ChevronDown, ChevronRight, CircleHelp, FilePlus2, FileText, FlaskConical, Home, Menu, MoreHorizontal, Plus, Search, Settings2, Sparkles, Star, Sun, Trash2, X } from 'lucide-react'
import InfiniteCanvas from './components/InfiniteCanvas'
import MathLab from './components/MathLab'
import ChemistryLab from './components/ChemistryLab'
import AssistantPanel from './components/AssistantPanel'
import RichEditor from './components/RichEditor'

type Page={id:string;title:string;content:string;updated:number;folder:string;favorite?:boolean}
type Notebook={id:string;name:string;color:string;pages:Page[]}
type View='notes'|'canvas'|'math'|'chemistry'
const starter:Notebook[]=[
 {id:'school',name:'School notes',color:'#8b9bce',pages:[
  {id:'welcome',title:'Welcome to NoteCraft',folder:'General',updated:Date.now(),favorite:true,content:'# Your ideas deserve room to grow.\n\nWelcome to **NoteCraft** — a calm, flexible workspace for learning, writing, and figuring things out.\n\n## A space that works the way you think\n\n- Write notes and organise your subjects\n- Work through maths, one step at a time\n- Keep chemistry equations and ideas together\n- Let your thoughts spill onto the page\n\n> Good notes are not about making everything look perfect. They are about making ideas easier to understand.\n\nStart writing below, or create a fresh page from the sidebar.'},
  {id:'biology',title:'Biology — revision',folder:'Science',updated:Date.now()-86400000,content:'## Biology revision\n\nAdd your class notes here…'}]},
 {id:'projects',name:'Projects',color:'#d5a276',pages:[{id:'ideas',title:'Project ideas',folder:'General',updated:Date.now()-172800000,content:'## Project ideas\n\nA place to collect questions worth investigating.'}]}
]
const uid=()=>Math.random().toString(36).slice(2,10)
const plain=(s:string)=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
function initialHtml(s:string){
 if(/^\s*</.test(s))return s
 return s.split(/\n{2,}/).map(block=>{const t=block.trim();if(!t)return '';const h=t.match(/^(#{1,3})\s+([\s\S]*)$/);if(h)return '<h'+h[1].length+'>'+esc(h[2])+'</h'+h[1].length+'>';if(t.startsWith('> '))return '<blockquote><p>'+esc(t.slice(2))+'</p></blockquote>';if(t.split('\n').every(x=>/^[-*]\s/.test(x)))return '<ul>'+t.split('\n').map(x=>'<li><p>'+esc(x.replace(/^[-*]\s/,''))+'</p></li>').join('')+'</ul>';return '<p>'+esc(t).replace(/\n/g,'<br>')+'</p>'}).join('')
}
const dateLabel=(t:number)=>new Intl.DateTimeFormat('en',{month:'short',day:'numeric'}).format(t)
export default function App(){
 const [notebooks,setNotebooks]=useState<Notebook[]>(()=>{try{const s=localStorage.getItem('notecraft-data');return s?JSON.parse(s) as Notebook[]:starter}catch{return starter}})
 const [activeNotebook,setActiveNotebook]=useState('school'),[activePage,setActivePage]=useState('welcome')
 const [view,setView]=useState<View>('notes'),[sidebarOpen,setSidebarOpen]=useState(true),[assistantOpen,setAssistantOpen]=useState(false)
 const [query,setQuery]=useState(''),[dark,setDark]=useState(false),[language,setLanguage]=useState('en'),[toast,setToast]=useState('')
 useEffect(()=>{localStorage.setItem('notecraft-data',JSON.stringify(notebooks))},[notebooks])
 const notebook=notebooks.find(n=>n.id===activeNotebook)??notebooks[0]
 const page=notebook?.pages.find(p=>p.id===activePage)??notebook?.pages[0]
 const allPages=useMemo(()=>notebooks.flatMap(n=>n.pages.map(p=>({...p,notebook:n.name,notebookId:n.id}))),[notebooks])
 const filtered=allPages.filter(p=>(p.title+' '+plain(p.content)+' '+p.notebook).toLowerCase().includes(query.toLowerCase()))
 const updatePage=(patch:Partial<Page>)=>setNotebooks(ns=>ns.map(n=>n.id!==activeNotebook?n:{...n,pages:n.pages.map(p=>p.id===page?.id?{...p,...patch,updated:Date.now()}:p)}))
 const notify=(m:string)=>{setToast(m);window.setTimeout(()=>setToast(''),2300)}
 const createPage=()=>{const p={id:uid(),title:'Untitled page',content:'',folder:'General',updated:Date.now()};setNotebooks(ns=>ns.map(n=>n.id===activeNotebook?{...n,pages:[p,...n.pages]}:n));setActivePage(p.id);setView('notes');notify('New page created')}
 const createNotebook=()=>{const p={id:uid(),title:'Untitled page',content:'',folder:'General',updated:Date.now()};const n={id:uid(),name:'New notebook',color:'#91a98b',pages:[p]};setNotebooks(ns=>[...ns,n]);setActiveNotebook(n.id);setActivePage(p.id);setView('notes')}
 const appendToPage=(text:string)=>{if(!page)return;updatePage({content:page.content+'<p>'+esc(text).replace(/\n/g,'<br>')+'</p>'});setView('notes');notify('Added to your page')}
 const deletePage=()=>{if(!page||!window.confirm('Move this page to trash? This first build deletes it from this browser.'))return;setNotebooks(ns=>ns.map(n=>n.id===activeNotebook?{...n,pages:n.pages.filter(p=>p.id!==page.id)}:n));setActivePage(notebook.pages.find(p=>p.id!==page.id)?.id??'');notify('Page deleted')}
 const wordCount=plain(page?.content??'').trim().split(/\s+/).filter(Boolean).length
 const pageHtml=initialHtml(page?.content??'')
 return <div className={dark?'app dark':'app'}>
  <header className="topbar"><div className="brand"><div className="brand-mark">n</div><span>note<span className="brand-light">craft</span></span></div><div className="topbar-center"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><strong>{notebook?.name}</strong>{page&&<><ChevronRight size={14}/><span>{page.title}</span></>}</div></div><div className="top-actions"><button className="icon-btn mobile-menu" title="Toggle sidebar" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu size={18}/></button><span className="save-status"><span className="save-dot"/>Saved on this device</span><button className="icon-btn" title="Toggle theme" onClick={()=>setDark(!dark)}><Sun size={18}/></button><button className="avatar" title="Local profile">M</button></div></header>
  <div className="shell">
   {sidebarOpen&&<aside className="sidebar"><button className="workspace-switch"><div className="workspace-icon">M</div><div><b>My workspace</b><small>Personal space · local</small></div><ChevronDown size={15}/></button>
    <div className="side-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search pages, formulas…"/></div>
    {query?<div className="search-results"><div className="side-label">SEARCH RESULTS · {filtered.length}</div>{filtered.map(p=><button className="search-result" key={p.id} onClick={()=>{setActiveNotebook(p.notebookId);setActivePage(p.id);setView('notes');setQuery('')}}><FileText size={15}/><span>{p.title}<small>{p.notebook}</small></span></button>)}</div>:<>
     <div className="nav-group"><div className="side-label">WORKSPACE</div><button className={'nav-item '+(view==='notes'?'active':'')} onClick={()=>setView('notes')}><Home size={16}/>Notes</button><button className={'nav-item '+(view==='canvas'?'active':'')} onClick={()=>setView('canvas')}><Activity size={16}/>Infinite canvas</button><button className={'nav-item '+(view==='math'?'active':'')} onClick={()=>setView('math')}><span className="nav-sigma">∑</span>Math studio</button><button className={'nav-item '+(view==='chemistry'?'active':'')} onClick={()=>setView('chemistry')}><Atom size={16}/>Chemistry studio</button><button className="nav-item" onClick={()=>setAssistantOpen(v=>!v)}><Sparkles size={16}/>AI companion</button></div>
     <div className="notebooks-head"><div className="side-label">YOUR NOTEBOOKS</div><button className="tiny-icon" title="Create notebook" onClick={createNotebook}><Plus size={16}/></button></div>
     <div className="notebook-list">{notebooks.map(n=><div key={n.id}><button className={'notebook-item '+(activeNotebook===n.id?'selected':'')} onClick={()=>{setActiveNotebook(n.id);setActivePage(n.pages[0]?.id??'');setView('notes')}}><span className="notebook-color" style={{background:n.color}}/><span>{n.name}</span><span className="page-count">{n.pages.length}</span></button>{activeNotebook===n.id&&n.pages.map(p=><button key={p.id} className={'page-link '+(activePage===p.id?'current':'')} onClick={()=>{setActivePage(p.id);setView('notes')}}><FileText size={14}/><span>{p.title}</span>{p.favorite&&<Star size={12} className="page-star" fill="currentColor"/>}</button>)}</div>)}</div><button className="new-page-side" onClick={createPage}><Plus size={15}/> New page</button>
    </>}
    <div className="sidebar-bottom"><button className="nav-item" onClick={()=>notify('Shortcuts: Ctrl/⌘ + B bold · Ctrl/⌘ + I italic · Ctrl/⌘ + Z undo')}><CircleHelp size={16}/>Help & shortcuts</button><button className="nav-item" onClick={()=>notify('Custom themes and cloud sync are planned for later stages')}><Settings2 size={16}/>Settings</button><div className="storage-card"><div className="storage-icon"><Sparkles size={16}/></div><div><b>Your notes stay yours.</b><small>Stored in this browser for now.</small></div></div></div>
   </aside>}
   <main className="main"><div className="main-inner">
    {view==='notes'&&page&&<><div className="page-topline"><div className="page-location"><span className="location-dot" style={{background:notebook?.color}}/>{notebook?.name}<ChevronRight size={13}/><span>{page.folder}</span></div><div className="page-actions"><button className="subtle-btn" onClick={()=>updatePage({favorite:!page.favorite})}><Star size={15} fill={page.favorite?'currentColor':'none'}/>{page.favorite?'Saved':'Favourite'}</button><button className="subtle-btn" onClick={()=>{navigator.clipboard?.writeText(plain(page.content));notify('Page text copied')}}><FileText size={15}/>Copy text</button><button className="icon-btn" title="Delete page" onClick={deletePage}><Trash2 size={16}/></button></div></div><div className="editor-heading"><input className="title-input" value={page.title} onChange={e=>updatePage({title:e.target.value})} placeholder="Untitled page"/><div className="metadata"><span>Edited {dateLabel(page.updated)}</span><span>·</span><span>{wordCount} words</span><span>·</span><label className="language-select">Spellcheck <select value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">English</option><option value="id">Bahasa Indonesia</option></select></label></div></div><RichEditor key={page.id} content={pageHtml} language={language} onChange={html=>updatePage({content:html})}/><div className="editor-footer"><span><Check size={13}/> Autosaved locally</span><span>NoteCraft rich editor</span></div></>}
    {view==='canvas'&&page&&<><div className="tool-page-heading canvas-page-heading"><div><div className="eyebrow">INFINITE NOTEBOOK</div><h1>{page.title}</h1><p>Move around a flexible workspace. Add blocks, sticky notes, and freehand marks.</p></div><button className="secondary-btn" onClick={()=>setView('notes')}><FileText size={14}/>Open text notes</button></div><InfiniteCanvas key={page.id} pageId={page.id}/></>}
    {view==='math'&&<MathLab onInsert={appendToPage}/>}
    {view==='chemistry'&&<ChemistryLab onInsert={appendToPage}/>}
    {!page&&view!=='math'&&view!=='chemistry'&&<div className="empty-page"><FilePlus2 size={30}/><h2>This notebook is empty</h2><p>Create a page to start collecting ideas.</p><button className="primary-btn" onClick={createPage}><Plus size={15}/>Create a page</button></div>}
   </div></main>
   {assistantOpen&&<AssistantPanel pageTitle={page?.title??'Study workspace'} context={plain(page?.content??'')} onInsert={appendToPage} onClose={()=>setAssistantOpen(false)}/>}
   {!assistantOpen&&<aside className="right-rail"><div className="rail-head"><span>STUDY TOOLS</span><MoreHorizontal size={16}/></div><button className="rail-tool" onClick={()=>setView('canvas')}><div className="rail-icon math-bg">✎</div><span><b>Infinite canvas</b><small>Sketch and organise ideas</small></span><ChevronRight size={15}/></button><button className="rail-tool" onClick={()=>setView('math')}><div className="rail-icon math-bg">∑</div><span><b>Math studio</b><small>Calculate and graph</small></span><ChevronRight size={15}/></button><button className="rail-tool" onClick={()=>setView('chemistry')}><div className="rail-icon chem-bg"><FlaskConical size={17}/></div><span><b>Chemistry studio</b><small>Elements and reactions</small></span><ChevronRight size={15}/></button><div className="rail-divider"/><div className="rail-section-title"><Sparkles size={15}/> AI COMPANION</div><div className="tip-card"><div className="tip-decoration">✳</div><b>Understand, don't just memorise.</b><p>Ask the AI companion to explain a difficult idea, inspect your working, or turn notes into practice questions.</p><button className="rail-cta" onClick={()=>setAssistantOpen(true)}>Open AI companion <ChevronRight size={13}/></button></div><div className="rail-bottom"><div className="version-label">NOTECRAFT · STAGE 2 BUILD</div></div></aside>}
  </div>
  {toast&&<div className="toast"><Check size={15}/>{toast}</div>}
 </div>
}
