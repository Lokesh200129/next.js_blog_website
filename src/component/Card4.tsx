import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface PageProps {
    id: string;
    title: string;
    category: string;
    imageUrl: string;
    content: string;
}

const BlogCard = ({ blog, style }: { blog: PageProps; style?: string }) => {
    const { id, title, category, imageUrl, content } = blog;

    return (
        <article className={`${style} overflow-hidden group border-b border-gray-100 last:border-0 mb-3`}>
            <Link href={`/${category}/${id}`} className="flex gap-4 items-start">

                <div className="relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-48 lg:w-48 shrink-0  overflow-hidden bg-gray-100">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 96px, 128px"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                </div>

                {/* Text Content Section */}
                <div className="flex-1 flex flex-col gap-1">
                    <h3 className="text-sm md:text-base lg:text-xl text-gray-900 font-bold line-clamp-3 transition-colors leading-tight">
                        {content}
                    </h3>
                </div>
            </Link>
        </article>
    );
};

export default BlogCard;