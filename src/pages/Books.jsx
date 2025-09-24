import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { mockApi } from '../api/mockApi'
import Loader from '../components/Loader'


export default function Books(){
const [books, setBooks] = useState(null)


useEffect(()=>{
let mounted = true
mockApi.listBooks().then(b=>{ if(mounted) setBooks(b) })
return ()=> mounted = false
},[])


if(!books) return <Loader />
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{books.map(b=> (
<Card key={b.id}>
<div className="text-lg font-semibold">{b.title}</div>
<div className="text-sm text-gray-600">{b.author}</div>
<p className="mt-3 text-sm text-gray-700">{b.desc}</p>
<div className="mt-4 flex items-center justify-between">
<div className={`px-2 py-1 rounded ${b.available? 'bg-green-100 text-green-800':'bg-red-100 text-red-800'}`}>{b.available? 'Available':'Checked out'}</div>
<button className="px-3 py-1 border rounded">View</button>
</div>
</Card>
))}
</div>
)
}