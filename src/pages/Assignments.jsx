import React, { useEffect, useState } from 'react'
import { mockApi } from '../api/mockApi'
import Card from '../components/Card'
import Loader from '../components/Loader'


export default function Assignments(){
const [items, setItems] = useState(null)
useEffect(()=>{ let m = true; mockApi.listAssignments().then(a=>{ if(m) setItems(a) }); return ()=> m=false },[])
if(!items) return <Loader />
return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{items.map(it=> (
<Card key={it.id}>
<div className="flex justify-between items-start">
<div>
<div className="font-semibold">{it.title}</div>
<div className="text-sm text-gray-500">Due: {it.due}</div>
</div>
<div className="text-xs px-2 py-1 rounded bg-yellow-100">{it.status}</div>
</div>
<div className="mt-3 text-sm text-gray-700">Submit via the portal. Attach PDF or link to GitHub for projects.</div>
</Card>
))}
</div>
)
}