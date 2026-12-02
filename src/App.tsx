import { useEffect, useMemo, useState } from 'react'
import { Activity, AlignLeft, ArrowDownRight, ArrowLeft, Atom, BookOpen, Check, ChevronDown, ChevronRight, CircleHelp, Command, Copy, FilePlus2, FileText, FlaskConical, Folder, GraduationCap, Grid2X2, HelpCircle, Home, Keyboard, Lightbulb, List, Menu, MoreHorizontal, PanelLeftClose, Plus, Search, Settings2, Sparkles, SquarePen, Star, Sun, Trash2, Type, X } from 'lucide-react'

type Page = { id: string; title: string; content: string; updated: number; folder: string; favorite?: boolean }
type Notebook = { id: string; name: string; color: string; pages: Page[] }
const starter: Notebook[] = [
  { id: 'school', name: 'School notes', color: '#8b9bce', pages: [
    { id: 'welcome', title: 'Welcome to NoteCraft', folder: 'General', updated: Date.now(), favorite: true, content: '# Your ideas deserve room to grow.\n\nWelcome to **NoteCraft** — a calm, flexible workspace for learning, writing, and figuring things out.\n\n## A space that works the way you think\n\n- Write notes and organise your subjects\n- Work through maths, one step at a time\n- Keep chemistry equations and ideas together\n- Let your thoughts spill onto the page\n\n> Good notes are not about making everything look perfect. They are about making ideas easier to understand.\n\n### A few shortcuts\n- Use the toolbar to add headings and lists\n- Your notes save automatically in this browser\n- Create a page whenever a new idea appears\n\nStart writing below, or create a fresh page from the sidebar.' },
    { id: 'biology', title: 'Biology — revision', folder: 'Science', updated: Date.now() - 86400000, content: '## Biology revision\n\nAdd your class notes here…' },
  ]},
  { id: 'projects', name: 'Projects', color: '#d5a276', pages: [
    { id: 'ideas', title: 'Project ideas', folder: 'General', updated: Date.now() - 172800000, content: '## Project ideas\n\nA place to collect questions worth investigating.' },
  ]},
]
const uid = () => Math.random().toString(36).slice(2, 10)
const dateLabel = (time: number) => new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(time)

export default function App() {
  const [notebooks, setNotebooks] = useState<Notebook[]>(() => {
    try { const saved = localStorage.getItem('notecraft-data'); return saved ? JSON.parse(saved) as Notebook[] : starter } catch { return starter }
  })
  const [activeNotebook, setActiveNotebook] = useState('school')
  const [activePage, setActivePage] = useState('welcome')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(false)
  const [showMath, setShowMath] = useState(false)
  const [showChem, setShowChem] = useState(false)
  const [mathInput, setMathInput] = useState('2 + 2')
  const [toast, setToast] = useState('')
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => { localStorage.setItem('notecraft-data', JSON.stringify(notebooks)) }, [notebooks])
  const notebook = notebooks.find(n => n.id === activeNotebook) ?? notebooks[0]
  const page = notebook?.pages.find(p => p.id === activePage) ?? notebook?.pages[0]
  const allPages = useMemo(() => notebooks.flatMap(n => n.pages.map(p => ({ ...p, notebook: n.name, notebookId: n.id }))), [notebooks])
  const filtered = allPages.filter(p => (p.title + p.content + p.notebook).toLowerCase().includes(query.toLowerCase()))
  const updatePage = (patch: Partial<Page>) => setNotebooks(ns => ns.map(n => n.id !== activeNotebook ? n : { ...n, pages: n.pages.map(p => p.id === page?.id ? { ...p, ...patch, updated: Date.now() } : p) }))
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2200) }
  const createPage = () => {
    const p = { id: uid(), title: 'Untitled page', content: '', folder: 'General', updated: Date.now() }
    setNotebooks(ns => ns.map(n => n.id === activeNotebook ? { ...n, pages: [p, ...n.pages] } : n)); setActivePage(p.id); notify('New page created')
  }
  const createNotebook = () => {
    const n = { id: uid(), name: 'New notebook', color: '#91a98b', pages: [{ id: uid(), title: 'Untitled page', content: '', folder: 'General', updated: Date.now() }] }
    setNotebooks(ns => [...ns, n]); setActiveNotebook(n.id); setActivePage(n.pages[0].id); notify('Notebook created')
  }
  const insert = (text: string) => { updatePage({ content: (page?.content ?? '') + text }); notify('Added to your page') }
  const mathResult = (() => {
    const s = mathInput.trim()
    if (!/^[0-9\s()+\-*\/% .^]+$/.test(s)) return 'Use numbers and basic operators only'
    try { const value = Function('"use strict"; return (' + s.replace(/\^/g, '**') + ')')(); return Number.isFinite(value) ? String(value) : 'Cannot calculate this expression' } catch { return 'Check the expression and try again' }
  })()

  return <div className={dark ? 'app dark' : 'app'}>
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><span>n</span></div><span>note<span className="brand-light">craft</span></span></div>
      <div className="topbar-center"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><strong>{notebook?.name}</strong><ChevronRight size={14}/><span>{page?.title}</span></div></div>
      <div className="top-actions">
        <button className="icon-btn mobile-menu" title="Toggle sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}><Menu size={18}/></button>
        <span className="save-status"><span className="save-dot"/><span>All changes saved</span></span>
        <button className="icon-btn" title="Toggle theme" onClick={() => setDark(!dark)}><Sun size={18}/></button>
        <button className="avatar" title="Your profile">M</button>
      </div>
    </header>

    <div className="shell">
      {sidebarOpen && <aside className="sidebar">
        <button className="workspace-switch"><div className="workspace-icon">M</div><div><b>My workspace</b><small>Personal space</small></div><ChevronDown size={15}/></button>
        <div className="side-search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search everything…"/><kbd>⌘ K</kbd></div>
        {query ? <div className="search-results"><div className="side-label">SEARCH RESULTS · {filtered.length}</div>{filtered.map(p => <button className="search-result" key={p.id} onClick={() => {setActiveNotebook(p.notebookId);setActivePage(p.id);setQuery('')}}><FileText size={15}/><span>{p.title}<small>{p.notebook}</small></span></button>)}</div> : <>
          <div className="nav-group"><div className="side-label">MENU</div>
            <button className="nav-item active"><Home size={16}/>Home</button>
            <button className="nav-item" onClick={() => notify('Your favourites are marked with a star')}><Star size={16}/>Favourites</button>
            <button className="nav-item" onClick={() => notify('You are all caught up')}><Activity size={16}/>Recent</button>
          </div>
          <div className="notebooks-head"><div className="side-label">YOUR NOTEBOOKS</div><button className="tiny-icon" title="Create notebook" onClick={createNotebook}><Plus size={16}/></button></div>
          <div className="notebook-list">{notebooks.map(n => <div key={n.id}>
            <button className={'notebook-item ' + (activeNotebook === n.id ? 'selected' : '')} onClick={() => {setActiveNotebook(n.id);setActivePage(n.pages[0]?.id)}}><span className="notebook-color" style={{background:n.color}}/><span>{n.name}</span><span className="page-count">{n.pages.length}</span></button>
            {activeNotebook === n.id && n.pages.map(p => <button key={p.id} className={'page-link ' + (activePage === p.id ? 'current' : '')} onClick={() => setActivePage(p.id)}><FileText size={14}/><span>{p.title}</span>{p.favorite && <Star size={12} className="page-star" fill="currentColor"/>}</button>)}
          </div>)}</div>
          <button className="new-page-side" onClick={createPage}><Plus size={15}/> New page</button>
        </>}
        <div className="sidebar-bottom"><button className="nav-item" onClick={() => setShowHelp(true)}><CircleHelp size={16}/>Help & shortcuts</button><button className="nav-item" onClick={() => notify('Settings are coming in a future update')}><Settings2 size={16}/>Settings</button><div className="storage-card"><div className="storage-icon"><Sparkles size={16}/></div><div><b>Your space, your pace.</b><small>Notes are saved on this device.</small></div></div></div>
      </aside>}

      <main className="main">
        <div className="main-inner">
          <div className="page-topline"><div className="page-location"><span className="location-dot" style={{background:notebook?.color}}/>{notebook?.name}<ChevronRight size={13}/><span>{page?.folder}</span></div><div className="page-actions"><button className="subtle-btn" onClick={() => updatePage({favorite:!page?.favorite})}><Star size={15} fill={page?.favorite ? 'currentColor' : 'none'}/>{page?.favorite ? 'Saved' : 'Favourite'}</button><button className="subtle-btn" onClick={() => {navigator.clipboard?.writeText(page?.content ?? '');notify('Page text copied')}}><Copy size={15}/>Copy</button><button className="icon-btn" title="More options" onClick={() => notify('More page options coming soon')}><MoreHorizontal size={18}/></button></div></div>
          <div className="editor-heading"><input className="title-input" value={page?.title ?? ''} onChange={e => updatePage({title:e.target.value})} placeholder="Untitled page"/><div className="metadata"><span>Last edited {page ? dateLabel(page.updated) : 'just now'}</span><span className="meta-divider">·</span><span>{(page?.content ?? '').trim().split(/\s+/).filter(Boolean).length} words</span></div></div>
          <div className="toolbar"><div className="tool-cluster"><button title="Text style" onClick={() => insert('\n## Heading\n')}><Type size={17}/><ChevronDown size={11}/></button><i/><button title="Bold" onClick={() => insert(' **bold text** ')}><b>B</b></button><button title="Italic" onClick={() => insert(' *italic text* ')}><i>I</i></button><button title="Bullet list" onClick={() => insert('\n- List item\n- List item\n')}><List size={17}/></button><button title="Divider" onClick={() => insert('\n---\n')}><AlignLeft size={17}/></button></div><div className="toolbar-spacer"/><button className="tool-feature" onClick={() => setShowMath(true)}><span className="math-symbol">∑</span>Math</button><button className="tool-feature" onClick={() => setShowChem(true)}><Atom size={16}/>Chemistry</button><button className="ai-button" onClick={() => notify('AI assistant will be connected in a later build')}><Sparkles size={15}/>Ask AI</button></div>
          <div className="writing-area"><div className="paper-ruler"><span>YOUR PAGE</span><span>MARKDOWN SUPPORTED</span></div><textarea spellCheck value={page?.content ?? ''} onChange={e => updatePage({content:e.target.value})} placeholder="Start with a thought…&#10;&#10;Type / for commands, or just let your ideas flow." aria-label="Note editor"/></div>
          <div className="editor-footer"><span><Check size={13}/> Saved locally</span><span>Made for curious minds <span className="footer-spark">✳</span></span></div>
        </div>
      </main>

      <aside className="right-rail"><div className="rail-head"><span>QUICK TOOLS</span><button className="tiny-icon" onClick={() => notify('Customise your tools in Settings soon')}><MoreHorizontal size={17}/></button></div><button className="rail-tool" onClick={() => setShowMath(true)}><div className="rail-icon math-bg">∑</div><span><b>Math workspace</b><small>Calculate & explore</small></span><ChevronRight size={15}/></button><button className="rail-tool" onClick={() => setShowChem(true)}><div className="rail-icon chem-bg"><FlaskConical size={17}/></div><span><b>Chemistry tools</b><small>Elements & equations</small></span><ChevronRight size={15}/></button><div className="rail-divider"/><div className="rail-section-title"><Lightbulb size={15}/> A LITTLE TIP</div><div className="tip-card"><div className="tip-decoration">✳</div><b>Capture first. Organise later.</b><p>Don't interrupt a good idea just to find the perfect folder. Get it down, then tidy it up.</p></div><div className="rail-bottom"><div className="keyboard-hint"><Command size={13}/> <span>+</span> <kbd>K</kbd><small>Search your notes</small></div><div className="version-label">NOTECRAFT · EARLY ACCESS</div></div></aside>
    </div>

    {showMath && <div className="modal-backdrop" onMouseDown={e => {if(e.target===e.currentTarget)setShowMath(false)}}><section className="modal"><div className="modal-head"><div className="modal-title-icon math-bg">∑</div><div><h2>Math workspace</h2><p>A quick scratchpad for calculations</p></div><button className="icon-btn close-btn" onClick={() => setShowMath(false)}><X size={18}/></button></div><label className="field-label">EXPRESSION</label><input className="math-field" value={mathInput} onChange={e => setMathInput(e.target.value)} onKeyDown={e => e.key==='Enter' && insert('\n' + mathInput + ' = ' + mathResult + '\n')} autoFocus/><div className="result-box"><small>RESULT</small><strong>{mathResult}</strong></div><p className="modal-note">Supports basic arithmetic: +, −, ×, ÷, brackets, powers (^) and percentages.</p><div className="modal-actions"><button className="secondary-btn" onClick={() => setMathInput('')}>Clear</button><button className="primary-btn" onClick={() => {insert('\n' + mathInput + ' = ' + mathResult + '\n');setShowMath(false)}}>Add to page <ArrowDownRight size={15}/></button></div></section></div>}
    {showChem && <div className="modal-backdrop" onMouseDown={e => {if(e.target===e.currentTarget)setShowChem(false)}}><section className="modal"><div className="modal-head"><div className="modal-title-icon chem-bg"><FlaskConical size={19}/></div><div><h2>Chemistry workspace</h2><p>Quick reference for your chemistry notes</p></div><button className="icon-btn close-btn" onClick={() => setShowChem(false)}><X size={18}/></button></div><div className="element-grid">{[['H','1','Hydrogen'],['He','2','Helium'],['Li','3','Lithium'],['Be','4','Beryllium'],['B','5','Boron'],['C','6','Carbon'],['N','7','Nitrogen'],['O','8','Oxygen'],['F','9','Fluorine'],['Ne','10','Neon'],['Na','11','Sodium'],['Mg','12','Magnesium'],['Al','13','Aluminium'],['Si','14','Silicon'],['P','15','Phosphorus'],['S','16','Sulfur'],['Cl','17','Chlorine'],['Ar','18','Argon']].map(el => <button className="element" key={el[0]} onClick={() => {insert(' ' + el[0] + ' ');setShowChem(false)}}><small>{el[1]}</small><b>{el[0]}</b><span>{el[2]}</span></button>)}</div><p className="modal-note">Select an element to insert its symbol into your notes. This is a starter reference, not a complete periodic table.</p><div className="modal-actions"><button className="primary-btn" onClick={() => {insert('\n## Chemistry notes\n');setShowChem(false)}}>Add chemistry heading <ArrowDownRight size={15}/></button></div></section></div>}
    {showHelp && <div className="modal-backdrop" onMouseDown={e => {if(e.target===e.currentTarget)setShowHelp(false)}}><section className="modal"><div className="modal-head"><div className="modal-title-icon"><Keyboard size={19}/></div><div><h2>Quick guide</h2><p>Make yourself at home</p></div><button className="icon-btn close-btn" onClick={() => setShowHelp(false)}><X size={18}/></button></div><div className="help-list"><p><kbd>Ctrl</kbd> + <kbd>F</kbd><span>Use your browser's find feature</span></p><p><kbd>Ctrl</kbd> + <kbd>B</kbd><span>Bold text in compatible editors</span></p><p><kbd>Ctrl</kbd> + <kbd>I</kbd><span>Italic text in compatible editors</span></p><p><kbd>⌘</kbd> + <kbd>K</kbd><span>Search notes using the sidebar search</span></p></div><p className="modal-note">NoteCraft is an early build. Notes are stored locally in this browser, so they are not synced across devices yet.</p><div className="modal-actions"><button className="primary-btn" onClick={() => setShowHelp(false)}>Got it</button></div></section></div>}
    {toast && <div className="toast"><Check size={15}/>{toast}</div>}
  </div>
}
