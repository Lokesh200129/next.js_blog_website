"use client"
import { categories } from "../lib/data";
import { blogPosts } from "../lib/data";
import Card1 from '../component/Card1'
import Card2 from '../component/Card2'
import Card3 from '../component/Card3'
import Card4 from '../component/Card4'
import { useState } from "react";

interface BlogPost {
  id: string,
  title: string,
  category: string,
  date: string,
  imageUrl: string,
  author: string
}

const getBlog = (blogArray: BlogPost[], category: string, startCount: number, endCount: number) => {
  if (blogArray.length < 1) return [];
  const resultArray = blogArray?.filter((blog) => blog.category === category).slice(startCount, endCount)
  return resultArray
}

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(8);

  const loadMore = () => {
    setVisibleCount((prevCount) => prevCount + 4);
  };


  return (
    <main className="flex flex-col items-center w-full ">
      {categories?.map((category, idx) => {
        return (
          <div key={idx} className="w-full">
            {category === "Technology" && (
              <section className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 md:px-14">
                <div className="grid grid-cols-1">
                  {getBlog(blogPosts, category, 0, 1)?.map((blog) => (
                    <Card1 key={blog.id} blog={blog} imageHeight='h-[40vh] lg:h-[60vh] max-h-[600px]' />
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {getBlog(blogPosts, category, 1, 5)?.map((blog) => (
                    <Card2 key={blog.id} blog={blog} style="w-full" imageHeight="h-48" />
                  ))}
                </div>
              </section>
            )}
            {category === "Textile" && (
              <section className="my-16 lg:my-32 px-4 md:px-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {getBlog(blogPosts, category, 0, 4)?.map((blog) => (
                    <Card2 key={blog.id} blog={blog} style='' imageHeight="h-52" />
                  ))}
                </div>
              </section>
            )}
          </div>
        )
      })}
      {/* MUST READ Section */}
      <section className="bg-black p-4 md:p-14 w-full">
        <p className="text-red-400 text-3xl md:text-4xl font-bold pb-6 ">Must Read</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 hover:text-red-400 justify-center items-start">
          {categories?.map((category, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-8">
              {getBlog(blogPosts, category, 0, 2)?.map((blog) => (
                <Card2 key={blog.id} blog={blog} style="text-white hover:text-red-400 " imageHeight="h-68" tagStyle="bg-red-400" />
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 w-full mt-22 px-4 md:px-14 gap-8 relative mb-18">
        <div className="lg:col-span-2 flex flex-col gap-8 justify-center items-center">
          <div className=" grid gap-8 lg:gap-6 items-center justify-center ">
            {blogPosts.slice(0, visibleCount).map((blog, idx) => (
              <Card3 key={idx} blog={blog} style=" lg:h-80" />
            ))}
          </div>
          {visibleCount < blogPosts.length &&
            <button className="bg-blue-600 rounded text-white w-[40%] py-2 cursor-pointer" onClick={loadMore}>Load More</button>
          }
        </div>
        <div className="w-full sticky top-22 self-start">
          <h1 className="font-bold text-2xl text-blue-600 mb-4  pb-2">
            You May Also Like!
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {blogPosts.slice(0, 4).map((blog) => (
              <Card4 key={blog.id} blog={blog} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}