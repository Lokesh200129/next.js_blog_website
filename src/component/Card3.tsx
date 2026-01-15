import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Date from './ui/Date';
interface PageProps {
    id: string,
    title: string,
    category: string,
    date: string,
    imageUrl: string
    author: string,
    content: string
}

const BlogCard = ({ blog, style }: { blog: PageProps, style?: string }) => {
    const { id, title, category, date, imageUrl, author, content } = blog;

    return (
        <Link href={`/${category}/${id}`} className="group block w-full">
            <div className={` ${style} overflow-hidden flex flex-col lg:flex-row gap-6 flex-1 `}>
                <div className="relative w-full lg:w-96 lg:h-auto shrink-0 overflow-hidden">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 384px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>

                {/* Content Section */}
                <div className="flex flex-col gap-3 md:gap-4 lg:gap-6 w-full ">
                    <span className={` bg-backdrop-blur-sm px-2 py-1 rounded shadow-sm text-[10px] text-xs tracking-wider z-10 capitalize w-fit bg-[#2261bf] text-white`}>
                        {category}
                    </span>
                    <h2 className="line-clamp-4 text-2xl md:text-3xl font-bold text-black">
                        {title}
                    </h2>
                    <p className="text-gray-600 
                    md:text-base line-clamp-3 text-lg md:line-clamp-4 lg:line-clamp-6">
                        {content}
                    </p>
                    <div className='flex flex-wrap justify-between items-center pr-2 text-gray-600'>
                        <div className='flex items-center gap-3'>
                            <span className='h-10 w-10 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-lg shadow-md'>
                                {author.charAt(0)}
                            </span>
                            <div>
                                <p className="text-gray-500 text-xs">Written By</p>
                                <h2 className="font-bold text-gray-800">{author}</h2>
                            </div>
                        </div>
                        <Date date={date} />
                    </div>
                </div>
            </div >
        </Link>
    );
};

export default BlogCard;