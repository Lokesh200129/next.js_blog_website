import React from 'react'


const page = () => {
    const headingStyle = 'text-2xl font-semibold py-4'
    return (
        <article className='py-8 px-14 w-4/5 text-xl' >
            <h1 className='text-4xl font-bold py-8 text-blue-500'>Privacy Policy</h1>
            <p>At US News Insider, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website.
            </p>
            <h2 className={`${headingStyle}`}>Information We Collect</h2>
            <p>We may collect the following types of information:

                <strong>Personal Information</strong> : When you subscribe, contact us, or interact with our site, we may collect your name, email address, and other details.

                <strong>Non-Personal Information</strong>: We automatically collect data such as your IP address, browser type, operating system, and browsing behavior through cookies and analytics tools.</p>
            <h1 className={`${headingStyle}`}>How We Use Your Information</h1>
            <p >We use the collected information to:

                - Provide and improve our website and services.

                - Personalize your experience and deliver relevant content.

                - Respond to inquiries and provide customer support.

                - Analyze website traffic and user engagement.

                - Ensure security and prevent fraudulent activities.</p>

            <h2 className={`${headingStyle}`}>Cookies and Tracking Technologies</h2>
            <p>We use cookies to enhance your experience, analyze traffic, and deliver personalized content. You can manage your cookie preferences through your browser settings.

            </p>
            <h2 className={`${headingStyle}`}>Third-Party Cookies & Tracking</h2>
            <p>We do not sell or rent your personal information. However, we may share data with third parties in the following cases:

                - With service providers who assist us in website operations.

                - When required by law or to protect our legal rights.

                - With advertisers and analytics providers to enhance user experience.</p>

            <h2 className={`${headingStyle}`}>Data Security
            </h2>
            <p>We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, or disclosure. However, no online transmission is completely secure, and we cannot guarantee absolute security.
            </p>

            <h2 className={`${headingStyle}`}>Your Rights and Choices
            </h2>
            <p>Depending on your location, you may have the right to:

                - Access, correct, or delete your personal data.

                - Opt out of marketing communications.

                - Disable cookies through your browser settings.

                - Request information about how we process your data.</p>
            <h2 className={`${headingStyle}`}>Third-Party Links</h2>
            <p>Our website may contain links to third-party sites. We are not responsible for their privacy policies or practices.
            </p>
            <h2 className={`${headingStyle}`}>Contact Us</h2>
            <p>If you have any questions or concerns about this Privacy Policy, please contact us at contact@usnewsinsider.com.
            </p>
        </article >
    )
}

export default page