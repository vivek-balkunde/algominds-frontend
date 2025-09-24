import React from 'react'
import { motion } from 'framer-motion'


export default function Card({ children, className = '' }) {
    return (
        <motion.div whileHover={{ y: -6 }} className={`bg-white rounded-2xl p-5 shadow-md ${className}`}>
            {children}
        </motion.div>
    )
}