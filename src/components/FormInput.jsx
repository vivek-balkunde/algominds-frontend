import React from 'react'


export default function FormInput({ label, ...rest }) {
    return (
        <label className="block">
            <div className="text-sm mb-1 text-gray-700">{label}</div>
            <input className="w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-primary" {...rest} />
        </label>
    )
}