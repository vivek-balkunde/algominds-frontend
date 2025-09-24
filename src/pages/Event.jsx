import React, { useEffect, useState } from 'react'
import { mockApi } from '../api/mockApi'
import Card from '../components/Card'
import Loader from '../components/Loader'


export default function Events(){
const [items, setItems] = useState(null)
useEffect(()=>{ let m=true; mockApi.listEvents().then(a=>{ if(m) setItems(a) }); return ()=> m=false },[])
if(!items) return <Loader />


const past = items.filter(i=> i.type === 'past')
const upcoming = items.filter(i=> i.type === 'upcoming')


return (
<div className="grid md:grid-cols-2 gap-6">
<div>
<h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
<div className="space-y-4">
{upcoming.map(e=> (
<Card key={e.id}>
<div className="font-semibold">{e.title}</div>
<div className="text-sm text-gray-500">{e.date}</div>
</Card>
))}
</div>
</div>


<div>
<h3 className="text-lg font-semibold mb-4">Past Events</h3>
<div className="space-y-4">
{past.map(e=> (
<Card key={e.id}>
<div className="font-semibold">{e.title}</div>
<div className="text-sm text-gray-500">{e.date}</div>
</Card>
))}
</div>
</div>
</div>
)
}