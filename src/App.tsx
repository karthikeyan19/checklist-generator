import { useEffect, useMemo, useState } from 'react'

type Task = { id: number; title: string; done: boolean }
type List = { title: string; tasks: Task[] }
const templates = [
  {name:'Travel packing',icon:'✈️',desc:'Get ready for a trip',items:['Travel documents and ID','Phone and charger','Clothes and shoes','Toiletries','Medication and essentials','Travel bookings']},
  {name:'Website launch',icon:'🚀',desc:'Launch with confidence',items:['Check mobile responsiveness','Test all links and forms','Add page titles and descriptions','Check favicon and social preview','Verify analytics','Submit sitemap','Test page speed']},
  {name:'Moving house',icon:'📦',desc:'Make moving day easier',items:['Book movers or transport','Arrange packing supplies','Update address details','Pack and label boxes','Transfer utilities','Clean old property']},
  {name:'Daily routine',icon:'☀️',desc:'A simple day reset',items:['Review today’s priorities','Drink water','Move or exercise','Complete the most important task','Take a proper break','Plan tomorrow']},
  {name:'Wedding preparation',icon:'💐',desc:'Keep the essentials together',items:['Confirm venue and date','Finalize guest list','Confirm vendors','Arrange outfits','Prepare invitations','Create day-of schedule']}
]
function loadList(): List {
  try { const saved = localStorage.getItem('checklist-generator'); if (saved) return JSON.parse(saved) as List } catch { /* ignore invalid saved data */ }
  return {title:'My checklist',tasks:[]}
}
export default function App() {
  const [list, setList] = useState<List>(loadList)
  const [newTask, setNewTask] = useState('')
  const done = useMemo(() => list.tasks.filter(task => task.done).length, [list.tasks])
  const progress = list.tasks.length ? Math.round(done / list.tasks.length * 100) : 0
  useEffect(() => { localStorage.setItem('checklist-generator', JSON.stringify(list)) }, [list])
  function add() { const title = newTask.trim(); if (!title) return; setList(current => ({...current,tasks:[...current.tasks,{id:Date.now(),title,done:false}]})); setNewTask('') }
  function useTemplate(template: typeof templates[number]) { setList({title:template.name,tasks:template.items.map((title,i)=>({id:Date.now()+i,title,done:false}))}) }
  function edit(task: Task) { const title = window.prompt('Edit task',task.title); if (title?.trim()) setList(current=>({...current,tasks:current.tasks.map(item=>item.id===task.id?{...item,title:title.trim()}:item)})) }
  return <div className="shell"><header className="top"><div className="brand">everyday<span>tools</span></div><span className="pill">Free · Saved on this device</span></header>
    <section className="hero"><div className="eyebrow">PLANNING TOOL</div><h1>Make a list. <span>Make it happen.</span></h1><p>Turn a busy mind into a clear plan. Create a checklist, tick things off and keep moving.</p></section>
    <div className="check-layout"><aside className="panel templates-panel"><div className="label">GET STARTED</div><h2>Choose a template</h2>{templates.map(template=><button key={template.name} className="template" onClick={()=>useTemplate(template)}><span className="emoji">{template.icon}</span><span><b>{template.name}</b><small>{template.desc}</small></span></button>)}<p className="muted">Or start with a blank checklist.</p></aside>
      <section className="panel"><div className="label">YOUR CHECKLIST</div><div className="endrow"><input className="title-input" aria-label="Checklist title" value={list.title} onChange={e=>setList(current=>({...current,title:e.target.value}))}/><button className="btn secondary" onClick={()=>window.print()}>Print / PDF</button></div>
        <div className="endrow"><span className="muted">Progress</span><b>{done} of {list.tasks.length} done · {progress}%</b></div><div className="progress"><div style={{width:progress+'%'}}/></div>
        <form className="add" onSubmit={e=>{e.preventDefault();add()}}><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add a task to your list…" aria-label="New task"/><button className="btn" disabled={!newTask.trim()}>Add task</button></form>
        {list.tasks.map(task=><div key={task.id} className={'task'+(task.done?' done':'')}><input type="checkbox" checked={task.done} aria-label={'Complete '+task.title} onChange={e=>setList(current=>({...current,tasks:current.tasks.map(item=>item.id===task.id?{...item,done:e.target.checked}:item)}))}/><span>{task.title}</span><button onClick={()=>edit(task)} aria-label="Edit task">✎</button><button onClick={()=>setList(current=>({...current,tasks:current.tasks.filter(item=>item.id!==task.id)}))} aria-label="Delete task">×</button></div>)}
        {!list.tasks.length&&<p className="muted">Your checklist is empty. Add a task or choose a template.</p>}
        <div className="endrow"><button className="btn secondary" onClick={()=>setList(current=>({...current,tasks:current.tasks.filter(task=>!task.done)}))} disabled={!done}>Clear completed</button><span className="muted">Saved automatically</span></div>
      </section>
    </div><footer className="footer">Useful little tools for everyday life. · Made to keep things simple.</footer>
  </div>
}
