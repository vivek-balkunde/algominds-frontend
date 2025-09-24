import React, { useEffect, useState } from 'react'
import { mockApi } from '../api/mockApi'
import Card from '../components/Card'
import Loader from '../components/Loader'


export default function Quizzes(){
const [items, setItems] = useState(null)
useEffect(()=>{ let m=true; mockApi.listQuizzes().then(a=>{ if(m) setItems(a) }); return ()=> m=false },[])
if(!items) return <Loader />
return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{items.map(q=> (
<Card key={q.id}>
<div className="font-semibold">{q.title}</div>
<div className="text-sm text-gray-500">Questions: {q.questions}</div>
<div className="mt-3"><button className="px-3 py-1 rounded bg-primary text-white">Start quiz</button></div>
</Card>
))}
</div>
)
}