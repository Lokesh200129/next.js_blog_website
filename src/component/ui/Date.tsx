import React from 'react'
import { CalendarRange } from 'lucide-react';


const Date = ({ date }: { date: string }) => {
    return (
        <time className="text-xs md:text-sm flex gap-1.5 items-center">
            <CalendarRange size={16} className='text-gray-700' />
            {date}
        </time>
    )
}

export default Date