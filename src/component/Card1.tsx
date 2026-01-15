import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Date from './ui/Date';
import CategoryTag from './ui/CategoryTag';
interface PageProps {
    id: string;
    title: string;
    category: string;
    date: string;
    imageUrl: string;
    author: string;
}

const BlogCard = ({ blog, imageHeight }: { blog: PageProps, imageHeight: string }) => {
    const { id, title, category, date, imageUrl, author } = blog;

    return (
        <article className="w-full group">
            <Link href={`/${category}/${id}`} className="block">
                <div className={` ${imageHeight} relative  w-full overflow-hidden  bg-gray-100`}>
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Category Tag */}
                    <CategoryTag category={category} style={`bg-[#2261bf] text-white `} />
                </div>

                {/* Content Section */}
                <div className="py-4">
                    <h2 className="mb-2 line-clamp-2 text-lg md:text-xl lg:text-3xl font-bold text-black transition-colors group-hover:text-blue-600 ">
                        {title}
                    </h2>

                    <div className='flex items-center justify-between mt-3 text-gray-500'>
                        <span className="text-xs md:text-sm font-semibold text-gray-700">
                            By <span className="text-blue-500">{author}</span>
                        </span>
                        <Date date={date} />
                    </div>
                </div>
            </Link>
        </article >
    );
};

export default BlogCard;