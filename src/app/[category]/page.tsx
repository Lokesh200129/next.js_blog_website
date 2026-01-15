import { blogPosts } from '../../lib/data'
import Card3 from "../../component/Card3";
import Card4 from "../../component/Card4";

interface pageProps {
    params: Promise<{ category: string }>
}

const Page = async ({ params }: pageProps) => {
    const { category } = await params;
    const filteredPosts = blogPosts.filter((blog) => blog.category.toLowerCase() === category)

    return (
        <main className="flex flex-col py-6 w-full">
            <div className='px-4 md:px-14 flex items-center gap-2 flex-wrap' >
                <span className='bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs'>Home</span>
                <span className="text-gray-400">/</span>
                <span className='bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs  font-medium'>
                    {category}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 w-full mt-8 gap-8 px-4 md:px-14 relative">
                <div className="lg:col-span-2 flex flex-col gap-8">
                    <h1 className='font-bold text-2xl md:text-4xl text-blue-600  w-fit uppercase'>
                        {category}
                    </h1>

                    {filteredPosts.length > 0 ? (
                        <div className="grid gap-22 md:gap-8">
                            {filteredPosts.map((blog, idx) => (
                                <Card3 key={idx} blog={blog} style='lg:h-80 ' />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 py-10">No posts found in this category.</p>
                    )}
                </div>

                <aside className="w-full sticky top-23 self-start">
                    <h1 className="font-bold text-2xl md:text-3xl text-blue-600 mb-8">
                        You May Also Like!
                    </h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

                        {[...filteredPosts].reverse().slice(0, 4).map((blog) => (
                            <Card4 key={blog.id} blog={blog} />
                        ))}
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Page;