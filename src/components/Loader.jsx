import React from 'react'


export default function Loader() {
    return (
        <div className="flex items-center justify-center py-10">
            <div className="w-12 h-12 rounded-full animate-spin border-4 border-gray-200 border-t-primary"></div>
        </div>
    )
}