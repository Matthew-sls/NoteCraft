import { useState } from 'react'
import { Bot, Check, ChevronDown, Send, Sparkles, X } from 'lucide-react'
type Mode='tutor'|'summarize'|'organize'|'improve'|'quiz'|'flashcards'|'diagnose'
type Message={role:'user'|'assistant';content:string}
export default function AssistantPanel({pageTitle,context,onInsert,onClose}:{pageTitle:string;context:string;onInsert:(text:string)=>void;onClose?:()=>void}){
 const [mode,setMode]=useState<Mode>('tutor'),[level,setLevel]=useState('standard'),[question,setQuestion]=useState(''),[messages,setMessages]=useState<Message[]>([]),[loading,setLoading]=useState(false),[error,setError]=useState(''),[draft,setDraft]=useState<string|null>(null)
 const ask=async(text=question)=>{
  if(!text.trim()||loading)return
  setMessages(v=>[...v,{role:'user',content:text}]);setQuestion('');setError('');setLoading(true);setDraft(null)
  try{
   const response=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,level,pageTitle,context:context.slice(0,18000),question:text,history:messages.slice(-8)})})
   const data=await response.json()
   if(!response.ok)throw new Error(data.error||'The assistant could not respond.')
   setMessages(v=>[...v,{role:'assistant',content:data.answer}]);setDraft(data.answer)
  }catch(e){setError(e instanceof Error?e.message:'Connection failed. Check the server setup.')}
  finally{setLoading(false)}
 }
 const modes:[Mode,string][]=[['tutor','Explain a concept'],['diagnose','Find my mistake'],['summarize','Summarise notes'],['organize','Organise notes'],['improve','Improve writing'],['quiz','Make a quiz'],['flashcards','Create flashcards']]
 return <aside className="assistant-panel">
  <div className="assistant-head"><div className="assistant-mark"><Sparkles size={17}/></div><div><b>NoteCraft AI</b><small>Academic companion · page-aware</small></div>{onClose&&<button className="icon-btn" onClick={onClose}><X size={17}/></button>}</div>
  <div className="assistant-context"><span>WORKING WITH</span><b>{pageTitle||'Current page'}</b><small>{context.trim()?context.trim().slice(0,115)+(context.trim().length>115?'…':''):'No page content yet'}</small></div>
  <div className="assistant-settings"><label>TOOL<select value={mode} onChange={e=>setMode(e.target.value as Mode)}>{modes.map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label><label>EXPLANATION<select value={level} onChange={e=>setLevel(e.target.value)}><option value="simple">Simple</option><option value="standard">Standard</option><option value="advanced">Advanced</option></select></label></div>
  <div className="assistant-messages">{messages.length===0&&<div className="assistant-empty"><div className="assistant-empty-icon"><Bot size={24}/></div><h3>Let's work it out.</h3><p>Ask about this page, check your reasoning, or turn your notes into revision material.</p><div className="assistant-prompts">{['Explain the key idea in this page','Find gaps or mistakes in my notes','Create 5 practice questions'].map(x=><button key={x} onClick={()=>ask(x)}>{x}<span>↗</span></button>)}</div></div>}{messages.map((m,i)=><div className={'chat-message '+m.role} key={i}><span>{m.role==='assistant'?'NOTECRAFT AI':'YOU'}</span><p>{m.content}</p>{m.role==='assistant'&&i===messages.length-1&&<button className="insert-answer" onClick={()=>onInsert('\n'+m.content+'\n')}><Check size={13}/> Insert into notes</button>}</div>)}{loading&&<div className="thinking"><span/><span/><span/> Thinking through it…</div>}{error&&<div className="assistant-error">{error}</div>}</div>
  <div className="assistant-compose"><textarea value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask()}}} placeholder="Ask about your notes…" rows={3}/><button disabled={!question.trim()||loading} onClick={()=>ask()}><Send size={15}/></button></div>
  <div className="assistant-disclaimer">Your page content is sent to your configured AI provider only when you send a request. Review your provider's privacy terms.</div>
 </aside>
}
