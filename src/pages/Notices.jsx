import React, { useEffect, useState } from 'react'
import { mockApi } from '../api/mockApi'
import Card from '../components/Card'
import Loader from '../components/Loader'


export default function Notices(){
const [items, setItems] = useState(null)
useEffect(()=>{ let m = true; mockApi.listNotices().then(a=>{ if(m) setItems(a) }); return ()=> m=false },[])
if(!items) return <Loader />
return (
<div className="space-y-4">
{items.map(n=> (
<Card key={n.id}>
<div className="font-semibold">{n.title}</div>
<div className="mt-2 text-sm text-gray-700">{n.body}</div>
</Card>
))}
</div>
)
}