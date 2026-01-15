import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '../../../lib/data';
import Card4 from '../../../component/Card4'
import Date from '@/src/component/ui/Date';
interface PageProps {
    params: Promise<{ category: string; id: string }>;
}

const BlogDetailPage = async ({ params }: PageProps) => {
    const { id } = await params;
    const post = blogPosts.find((p) => p.id === id);
    if (!post) {
        notFound();
    }
    return (
        <main className="grid grid-cols-1 lg:grid-cols-3 w-full px-4 md:px-14 py-6 gap-8">
            <div className="lg:col-span-2 gap-2">
                <div className='py-6 flex flex-wrap gap-2 items-center'>
                    <Link href="/" className='bg-gray-200 hover:bg-gray-300 text-black px-2 py-1 rounded text-xs '>Home</Link>
                    <span className="text-gray-400">/</span>
                    <Link href={`/${post.category.toLowerCase()}`} className='bg-gray-200 hover:bg-gray-300 text-black px-2 py-1 rounded text-xs '>{post?.category}</Link>
                    <span className="text-gray-400 hidden sm:inline">/</span>
                    <span className='bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs  truncate max-w-37.5 sm:max-w-none font-medium'>{post?.title}</span>
                </div>
                <div className="relative aspect-video h-[40vh] md:h-[60vh] w-full  overflow-hidden shadow-sm">
                    <Image
                        src={post.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Title Section */}
                <div className="py-6 border-b border-gray-100">
                    <h1 className="text-2xl md:text-4xl lg:text-4xl font-bold text-gray-900 leading-tight">
                        {post.title}
                    </h1>
                </div>

                <div className='flex justify-between items-center py-6 gap-4'>
                    <div className='flex items-center gap-3'>
                        <span className='h-12 w-12 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center text-lg shadow-md'>
                            {post.author.charAt(0)}
                        </span>
                        <div>
                            <p className="text-gray-500 text-xs">Written By</p>
                            <h2 className="font-bold text-gray-800">{post.author}</h2>
                        </div>
                    </div>
                    <Date date={post.date} />

                </div>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4 text-lg md:text-xl">
                    {post.content}
                </div>
            </div>
            <aside className="w-full">
                <div className="sticky top-24">
                    <h2 className="font-bold text-2xl text-blue-600 mb-6 py-2">
                        You May Also Like!
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                        {blogPosts.slice(0, 4).map((blog) => (
                            <Card4 key={blog.id} blog={blog} />
                        ))}
                    </div>
                </div>
            </aside>

        </main >
    );
};

export default BlogDetailPage;