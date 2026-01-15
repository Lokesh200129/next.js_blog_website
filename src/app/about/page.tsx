import React from 'react';

const AboutPage = () => {
    return (
        <main className="flex flex-col items-center min-h-screen py-12 bg-gray-50">
            <div className="max-w-4xl w-full px-4">
                <h1 className="text-4xl font-bold text-blue-600 mb-8 text-center">About Us</h1>

                <div className="bg-white rounded-xl shadow-sm p-8 mb-8 border border-gray-100">
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                        Welcome to our blog! We are dedicated to providing the most up-to-date and insightful content across various industries including Technology, Textile, Education, and Automobile.
                    </p>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                        Our mission is to empower our readers with knowledge that matters. Whether you are an industry professional, a student, or just a curious mind, we curate articles that spark interest and drive conversation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                        <div className="text-blue-600 font-bold text-xl mb-2">Our Mission</div>
                        <p className="text-gray-600">To inform, inspire, and innovate through quality content.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                        <div className="text-blue-600 font-bold text-xl mb-2">Our Vision</div>
                        <p className="text-gray-600">To be the most trusted source of industry insights.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
                        <div className="text-blue-600 font-bold text-xl mb-2">Our Team</div>
                        <p className="text-gray-600">A diverse group of experts passionate about storytelling.</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default AboutPage;