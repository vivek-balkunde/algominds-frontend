import React, { useEffect, useState } from 'react'
import { mockApi } from '../api/mockApi'
import Card from '../components/Card'
import Loader from '../components/Loader'


export default function Competitions(){
const [items, setItems] = useState(null)
useEffect(()=>{ let m=true; mockApi.listCompetitions().then(a=>{ if(m) setItems(a) }); return ()=> m=false },[])
if(!items) return <Loader />
return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{items.map(c=> (
<Card key={c.id}>
<div className="font-semibold">{c.title}</div>
<div className="text-sm text-gray-500">Date: {c.date}</div>
<div className="mt-2">Prize: {c.prize}</div>
</Card>
))}
</div>
)
}