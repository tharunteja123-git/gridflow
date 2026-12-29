import React, { useState, useEffect } from 'react';
import { Moon, Sun, GripVertical, ArrowUp, ArrowDown, BarChart3, PieChart, Activity } from 'lucide-react';

type RecordRow = { id:number; category:string; status:string; revenue:string };
const defaults = ['revenue','status','category'] as const;
type Widget = typeof defaults[number];
const names:Record<Widget,string> = {revenue:'Revenue overview',status:'Pipeline status',category:'Revenue by category'};
function loadLayout():Widget[]{
  try { const a=JSON.parse(localStorage.getItem('gridflow-layout')||'null'); if(Array.isArray(a)&&a.length===3&&defaults.every(x=>a.includes(x)))return a; } catch {}
  return [...defaults];
}
export function ThemeToggle({dark,onToggle}:{dark:boolean;onToggle:()=>void}){
 return <button className="icon" onClick={onToggle} aria-label={dark?'Switch to light theme':'Switch to dark theme'} title={dark?'Light theme':'Dark theme'}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>;
}
export function Dashboard({rows}:{rows:RecordRow[]}){
 const [layout,setLayout]=useState<Widget[]>(loadLayout);
 const [drag,setDrag]=useState<Widget|null>(null);
 const [announcement,setAnnouncement]=useState('');
 useEffect(()=>{try{localStorage.setItem('gridflow-layout',JSON.stringify(layout))}catch{}},[layout]);
 const move=(from:Widget,to:Widget)=>{if(from===to)return;setLayout(old=>{const a=[...old];const i=a.indexOf(from),j=a.indexOf(to);if(i<0||j<0)return old;a.splice(i,1);a.splice(j,0,from);return a;});setAnnouncement(`${names[from]} moved.`);};
 const total=rows.reduce((s,r)=>s+(Number(r.revenue)||0),0);
 const statuses=['Active','In progress','Pending'].map(name=>({name,value:rows.filter(r=>r.status===name).length}));
 const categories=[...new Set(rows.map(r=>r.category))].map(name=>({name,value:rows.filter(r=>r.category===name).reduce((s,r)=>s+(Number(r.revenue)||0),0)})).sort((a,b)=>b.value-a.value).slice(0,5);
 const money=(v:number)=>'$'+v.toLocaleString('en-US',{maximumFractionDigits:0});
 return <section className="widget-section" aria-label="Customizable dashboard"><div className="widget-heading"><div><h2>Workspace insights</h2><p>Drag cards or use the arrows to reorder.</p></div><button className="subtle-button" onClick={()=>{setLayout([...defaults]);setAnnouncement('Dashboard layout reset.')}}>Reset layout</button></div>
 <div className="widget-grid">{layout.map((w,i)=><article className={'widget-card '+(drag===w?'dragging':'')} key={w} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(drag)move(drag,w);setDrag(null)}}>
 <div className="widget-top"><span className="widget-icon">{w==='revenue'?<BarChart3 size={18}/>:w==='status'?<Activity size={18}/>:<PieChart size={18}/>}</span><div className="widget-controls"><button className="icon drag-handle" draggable onDragStart={e=>{setDrag(w);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',w)}} onDragEnd={()=>setDrag(null)} aria-label={`Drag ${names[w]}`} title="Drag to reorder"><GripVertical size={16}/></button><button className="icon" disabled={i===0} onClick={()=>move(w,layout[i-1])} aria-label={`Move ${names[w]} earlier`}><ArrowUp size={15}/></button><button className="icon" disabled={i===layout.length-1} onClick={()=>move(w,layout[i+1])} aria-label={`Move ${names[w]} later`}><ArrowDown size={15}/></button></div></div>
 <h3>{names[w]}</h3>
 {w==='revenue'?<><div className="widget-number">{money(total)}</div><p>Across {rows.length} records</p><div className="mini-bars" aria-hidden="true">{categories.map(c=><span key={c.name} style={{height:Math.max(3,total?c.value/total*100:0)+'%'}}/>)}</div></>:w==='status'?<div className="widget-list">{statuses.map(s=><div key={s.name}><span>{s.name}</span><b>{s.value}</b></div>)}</div>:<div className="widget-list">{categories.length?categories.map(c=><div key={c.name}><span>{c.name}</span><b>{money(c.value)}</b></div>):<p>No data yet.</p>}</div>}
 </article>)}</div><span className="sr" role="status">{announcement}</span></section>;
}
