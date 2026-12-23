import { StrictMode } from 'react'
import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
function App(){
 const [rows,setRows]=useState<Row[]>(readRows),[history,setHistory]=useState<Row[][]>([]),[future,setFuture]=useState<Row[][]>([]);
 const [view,setView]=useState<'grid'|'dashboard'>('grid'),[query,setQuery]=useState(''),[status,setStatus]=useState('All'),[sort,setSort]=useState<keyof Row>('id'),[asc,setAsc]=useState(true),[dark,setDark]=useState(()=>{try{return localStorage.getItem('gridflow-theme')==='dark'}catch{return false}}),[modal,setModal]=useState<'help'|'settings'|'add'|null>(null),[notice,setNotice]=useState(''),[mobile,setMobile]=useState(false),[draft,setDraft]=useState<Row>({id:0,name:'',category:'Analytics',status:'Active',revenue:'0',owner:''});
 const file=useRef<HTMLInputElement>(null),search=useRef<HTMLInputElement>(null);
 const [undoable,setUndoable]=useState(false);