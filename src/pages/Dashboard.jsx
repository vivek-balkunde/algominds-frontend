import React, { useEffect, useState } from 'react'
mockApi.listCompetitions()
]).then(([books, assignments, events, comps])=>{
if(!mounted) return
setCounts({books:books.length, assignments: assignments.length, events: events.length, competitions: comps.length})
})
return ()=> mounted = false
},[])


if(!counts) return <Loader />


return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.05}}>
<Card>
<div className="text-sm text-gray-500">Books available</div>
<div className="text-3xl font-bold">{counts.books}</div>
</Card>
</motion.div>


<motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.12}}>
<Card>
<div className="text-sm text-gray-500">Open assignments</div>
<div className="text-3xl font-bold">{counts.assignments}</div>
</Card>
</motion.div>


<motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.18}}>
<Card>
<div className="text-sm text-gray-500">Upcoming/past events</div>
<div className="text-3xl font-bold">{counts.events}</div>
</Card>
</motion.div>


<motion.div className="md:col-span-3" initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.24}}>
<Card>
<div className="flex items-center justify-between">
<div>
<div className="text-sm text-gray-500">Active competitions</div>
<div className="text-2xl font-semibold">{counts.competitions}</div>
</div>
<div className="text-xs text-gray-500">Tip: Click events for details</div>
</div>
</Card>
</motion.div>
</div>
)
