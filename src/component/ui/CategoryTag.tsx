import React from 'react'

const CategoryTag = ({ style, category }: { style: string, category: string }) => {
    return (
        <span className={`absolute top-3 left-3 bg-backdrop-blur-sm px-2 py-1 rounded shadow-sm text-[10px] md:text-xs tracking-wider z-10 capitalize ${style} `}>
            {category}
        </span>
    )
}

export default CategoryTag