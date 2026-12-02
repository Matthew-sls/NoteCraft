import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react'
import { Eraser, Hand, MousePointer2, PenLine, StickyNote, Type, ZoomIn, ZoomOut } from 'lucide-react'
type Item={id:string;x:number;y:number;w:number;h:number;text:string;color:string;kind:'text'|'note'}
type Stroke={id:string;points:{x:number;y:number}[];color:string;width:number}
const key=(id:string)=>'notecraft-canvas-'+id
export default function InfiniteCanvas({pageId}:{pageId:string}){
 const [items,setItems]=useState<Item[]>(()=>{try{return JSON.parse(localStorage.getItem(key(pageId))||'[]')}catch{return []}})
 const [strokes,setStrokes]=useState<Stroke[]>(()=>{try{return JSON.parse(localStorage.getItem(key(pageId)+'-strokes')||'[]')}catch{return []}})
 const [zoom,setZoom]=useState(1),[pan,setPan]=useState({x:0,y:0}),[tool,setTool]=useState<'select'|'pan'|'pen'|'eraser'>('select')
 const [selected,setSelected]=useState<string|null>(null),[color,setColor]=useState('#75866e')
 const board=useRef<HTMLDivElement>(null),drag=useRef<{id:string;dx:number;dy:number}|null>(null),panStart=useRef<{x:number;y:number;px:number;py:number}|null>(null),drawing=useRef(false),current=useRef<Stroke|null>(null)
 useEffect(()=>{localStorage.setItem(key(pageId),JSON.stringify(items))},[items,pageId])
 useEffect(()=>{localStorage.setItem(key(pageId)+'-strokes',JSON.stringify(strokes))},[strokes,pageId])
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem(key(pageId))||'[]'));setStrokes(JSON.parse(localStorage.getItem(key(pageId)+'-strokes')||'[]'))}catch{setItems([]);setStrokes([])}setSelected(null);setPan({x:0,y:0});setZoom(1)},[pageId])
 const add=(kind:'text'|'note')=>{const id=Math.random().toString(36).slice(2);setItems(v=>[...v,{id,x:220-pan.x/zoom,y:160-pan.y/zoom,w:kind==='note'?230:280,h:kind==='note'?170:130,text:kind==='note'?'New idea…':'Start typing…',color:kind==='note'?'#fff3c9':'#ffffff',kind}]);setSelected(id);setTool('select')}
 const point=(e:ReactPointerEvent)=>{const r=board.current!.getBoundingClientRect();return {x:(e.clientX-r.left-pan.x)/zoom,y:(e.clientY-r.top-pan.y)/zoom}}
 const down=(e:ReactPointerEvent)=>{if(e.target!==board.current && !(e.target as HTMLElement).classList.contains('canvas-grid'))return;board.current?.setPointerCapture(e.pointerId);if(tool==='pen'){drawing.current=true;current.current={id:Math.random().toString(36).slice(2),points:[point(e)],color,width:2.5};return}if(tool==='eraser'){const p=point(e);setStrokes(s=>s.filter(st=>!st.points.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<18)));return}if(tool==='pan'||e.button===1){panStart.current={x:e.clientX,y:e.clientY,px:pan.x,py:pan.y};return}setSelected(null)}
 const move=(e:ReactPointerEvent)=>{if(drawing.current&&current.current){const stroke=current.current;stroke.points.push(point(e));setStrokes(s=>[...s.filter(st=>st.id!==stroke.id),stroke]);return}if(panStart.current){setPan({x:panStart.current.px+e.clientX-panStart.current.x,y:panStart.current.py+e.clientY-panStart.current.y});return}if(drag.current){const activeDrag=drag.current;const p=point(e);setItems(v=>v.map(it=>it.id===activeDrag.id?{...it,x:p.x-activeDrag.dx,y:p.y-activeDrag.dy}:it))}if(tool==='eraser'){const p=point(e);setStrokes(s=>s.filter(st=>!st.points.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<18)))}}
 const up=()=>{drawing.current=false;current.current=null;panStart.current=null;drag.current=null}
 const wheel=(e:ReactWheelEvent)=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(z=>Math.max(.35,Math.min(2.2,z*(e.deltaY<0?1.08:.92))))}else setPan(p=>({x:p.x-e.deltaX,y:p.y-e.deltaY}))}
 const startItem=(e:ReactPointerEvent,it:Item)=>{if(tool!=='select')return;e.stopPropagation();setSelected(it.id);const p=point(e);drag.current={id:it.id,dx:p.x-it.x,dy:p.y-it.y}}
 const edit=(id:string,text:string)=>setItems(v=>v.map(it=>it.id===id?{...it,text}:it))
 const deleteSelected=()=>{if(!selected)return;setItems(v=>v.filter(it=>it.id!==selected));setSelected(null)}
 useEffect(()=>{const fn=(e:KeyboardEvent)=>{if((e.key==='Delete'||e.key==='Backspace')&&selected&&!['INPUT','TEXTAREA'].includes((e.target as HTMLElement).tagName)){deleteSelected()}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[selected])
 return <section className="canvas-shell">
  <div className="canvas-toolbar">
   <button className={tool==='select'?'active':''} title="Select and move" onClick={()=>setTool('select')}><MousePointer2 size={16}/></button>
   <button className={tool==='pan'?'active':''} title="Pan canvas" onClick={()=>setTool('pan')}><Hand size={16}/></button>
   <span className="canvas-tool-divider"/>
   <button className={tool==='pen'?'active':''} title="Draw" onClick={()=>setTool('pen')}><PenLine size={16}/></button>
   <button className={tool==='eraser'?'active':''} title="Erase strokes" onClick={()=>setTool('eraser')}><Eraser size={16}/></button><input className="canvas-color" type="color" value={color} title="Pen colour" onChange={e=>setColor(e.target.value)}/>
   <span className="canvas-tool-divider"/>
   <button title="Add text block" onClick={()=>add('text')}><Type size={16}/></button>
   <button title="Add sticky note" onClick={()=>add('note')}><StickyNote size={16}/></button>
   <div className="canvas-toolbar-spacer"/>
   <button title="Zoom out" onClick={()=>setZoom(z=>Math.max(.35,z-.1))}><ZoomOut size={15}/></button><span className="zoom-label">{Math.round(zoom*100)}%</span><button title="Zoom in" onClick={()=>setZoom(z=>Math.min(2.2,z+.1))}><ZoomIn size={15}/></button><button title="Reset view" onClick={()=>{setZoom(1);setPan({x:0,y:0})}}>Reset</button>
  </div>
  <div ref={board} className={'canvas-board '+(tool==='pen'?'drawing':'')} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onWheel={wheel}>
   <div className="canvas-grid" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}>
    <svg className="canvas-ink" width="100000" height="100000" viewBox="0 0 100000 100000">{strokes.map(s=><polyline key={s.id} points={s.points.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke={s.color} strokeWidth={s.width} strokeLinecap="round" strokeLinejoin="round"/>)}</svg>
    {items.map(it=><div key={it.id} className={'canvas-item '+(it.kind==='note'?'sticky-item':'text-item')+(selected===it.id?' selected':'')} style={{left:it.x,top:it.y,width:it.w,minHeight:it.h,background:it.color}} onPointerDown={e=>startItem(e,it)}>
      <div className="canvas-item-handle"><span>{it.kind==='note'?'IDEA':'TEXT BLOCK'}</span><button onPointerDown={e=>e.stopPropagation()} onClick={()=>setItems(v=>v.filter(x=>x.id!==it.id))}>×</button></div>
      <textarea value={it.text} onPointerDown={e=>e.stopPropagation()} onChange={e=>edit(it.id,e.target.value)} aria-label="Canvas text block"/>
     </div>)}
   </div>
  </div>
  <div className="canvas-foot"><span>Drag to move · Scroll to pan · Ctrl/⌘ + scroll to zoom</span><span>{items.length} blocks · {strokes.length} strokes</span></div>
 </section>
}
