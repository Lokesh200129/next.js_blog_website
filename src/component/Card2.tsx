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

const BlogCard = ({
    blog,
    style = "",
    imageHeight = "h-48 md:h-56 lg:h-64",
    tagStyle = ''
}: {
    blog: PageProps;
    style?: string;
    imageHeight?: string;
    tagStyle?: string
}) => {
    const { id, title, category, date, imageUrl } = blog;

    return (
        <Link href={`/${category}/${id}`} className="group block w-full">
            <article className={`${style} overflow-hidden flex flex-col transition-all duration-300`}>
                {/* Image Section */}
                <div className={`relative w-full overflow-hidden  ${imageHeight}`}>
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <CategoryTag category={category} style={`bg-[#2261bf] text-white ${tagStyle} `} />
                </div>

                {/* Content Section */}
                <div className="py-3 md:py-4">
                    <h2 className="mb-2 line-clamp-2 text-lg md:text-xl font-bold  transition-colors duration-200 ">
                        {title}
                    </h2>
                    <Date date={date} />
                </div>
            </article>
        </Link>
    );
};

export default BlogCard;