import React from 'react'


const page = () => {
    const headingStyle = 'text-2xl font-semibold py-4'
    return (
        <article className='py-8 px-14 w-4/5 text-xl' >
            <h1 className='text-4xl font-bold py-8 text-blue-500'>Cookie Policy</h1>
            <p>At US News Insider, we use cookies and similar tracking technologies to enhance your browsing experience, personalize content, analyze website traffic, and improve our services. This Cookie Policy explains how we use cookies, what types of cookies we utilize, and how you can manage your preferences.</p>
            <h2 className={`${headingStyle}`}>What Are Cookies?</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They help us recognize your device, remember your preferences, and improve website functionality. Cookies allow us to offer a seamless user experience and tailor our content to suit your interests.</p>
            <h1 className={`${headingStyle}`}>Types of Cookies We Use</h1>
            <p ><strong>Essential Cookies</strong>: Required for core website functionality, such as security, authentication, and page navigation. Without these cookies, the website may not function properly.

                <br />
                <strong> Performance Cookies </strong>: Collect anonymous data on website usage, such as page visits and loading times, to help us improve performance and user experience.
                <br />
                <strong>Functional Cookies</strong>: Remember your preferences (e.g., language settings, font size, and region) to provide a more personalized experience.
                <br />
                <strong>Advertising & Targeting Cookies</strong>: Used to deliver relevant ads based on your browsing habits and interests. These cookies may be set by third-party advertisers and help us measure the effectiveness of our marketing campaigns.
                <br />

                <strong> Analytics Cookies</strong>: Help us track website traffic, identify trends, and analyze user behavior through services like Google Analytics. This data helps us optimize our content and improve site functionality.
                <br />
                <strong>Third-Party Cookies</strong>: Some cookies are placed by third-party services integrated into our site, such as social media platforms, embedded videos, and advertising networks.</p>

            <h2 className={`${headingStyle}`}>How We Use Cookies</h2>
            <p>We use cookies to: <br />

                - Improve website functionality and security.
                - Analyze visitor behavior to enhance user experience.
                <br />

                - Provide personalized content and recommendations.
                <br />
                - Deliver targeted advertisements that match user interests.
                <br />
                - Ensure seamless integration with social media platforms.
                <br />
                - Monitor website performance and detect potential issues.</p>
            <h2 className={`${headingStyle}`}>Third-Party Cookies & Tracking</h2>
            <p>Some cookies on our site are placed by third-party services, such as analytics providers, advertisers, and social media platforms. These third parties may collect data about your online activities across different websites to deliver personalized ads and content.</p>

            <h2 className={`${headingStyle}`}>Managing Your Cookie Preferences</h2>
            <p>You have control over how cookies are used on our website. You can manage or disable cookies through your browser settings. Below are links to manage cookies for popular browsers:
                <br />
                <strong>Google Chrome</strong>: [Manage Cookies](https://support.google.com/chrome/answer/95647?hl=en)
                <br />
                <strong>Mozilla Firefox</strong>: [Manage Cookies](https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop)
                <br />
                <strong>Microsoft Edge</strong>: [Manage Cookies](https://support.microsoft.com/en-us/microsoft-edge/view-cookies-in-microsoft-edge-63947406-40ac-c3b4-7d80-1637143a6c3a)
                <br />
                <strong>Safari</strong>: [Manage Cookies](https://support.apple.com/en-us/HT201265)
                <br />
                Please note that disabling certain cookies may impact website functionality and limit your ability to access some features.</p>

            <h2 className={`${headingStyle}`}>Do Not Track (DNT) Signals</h2>
            <p>Some browsers allow users to send  &apos;Do Not Track&apos; signal to websites. While we respect your privacy, our website does not currently respond to DNT signals due to inconsistencies in how different browsers handle them.</p>
            <h2 className={`${headingStyle}`}>Changes to This Cookie Policy</h2>
            <p>We may update our Cookie Policy periodically to reflect changes in technology, legal requirements, or website functionality. Any modifications will be posted on this page, and we encourage you to review our policy regularly.
            </p>
            <h2 className={`${headingStyle}`}>Contact Us</h2>
            <p>If you have any questions about our Cookie Policy or how we use cookies, please contact us at:
                <br />
                📧 Email: contact@usnewsinsider.com
                <br />
                📍 Address: US News Insider, 1234 News Street, New York, NY 10001, USA
                <br />
                📞 Phone: +1 (555) 123-4567

            </p>
        </article >
    )
}

export default page