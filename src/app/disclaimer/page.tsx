import React from 'react'

const DisclaimerPage = () => {
    const headingStyle = 'text-2xl font-semibold py-4'

    return (
        <article className='py-8 px-14 w-4/5 text-xl'>
            <h1 className='text-4xl font-bold py-8 text-blue-500'>Disclaimer</h1>

            <p>
                The information provided by <strong>US News Insider</strong> is for general informational purposes only. All content on this website is published in good faith and is not intended as professional advice of any kind.
            </p>

            <h2 className={`${headingStyle}`}>No Warranties</h2>
            <p>
                While we strive to provide accurate and up-to-date information, US News Insider makes no warranties or representations about the completeness, reliability, or accuracy of the content. Any reliance you place on such information is strictly at your own risk.
            </p>

            <h2 className={`${headingStyle}`}>External Links</h2>
            <p>
                Our website may contain links to third-party websites for additional information or reference. US News Insider does not endorse or assume responsibility for the content, policies, or practices of any third-party sites.
            </p>

            <h2 className={`${headingStyle}`}>Professional Advice</h2>
            <p>
                Nothing on this website should be considered as financial, legal, medical, or any other form of professional advice. Always seek guidance from a qualified expert before making any decisions based on the information provided.
            </p>

            <h2 className={`${headingStyle}`}>Limitation of Liability</h2>
            <p>
                US News Insider, its affiliates, employees, and partners will not be held liable for any direct, indirect, or consequential damages arising from the use of our website or reliance on any information provided.
            </p>

            <h2 className={`${headingStyle}`}>Changes to This Disclaimer</h2>
            <p>
                We reserve the right to update or modify this disclaimer at any time without prior notice. Please review this page periodically for any changes.
            </p>

            <h2 className={`${headingStyle}`}>Contact Us</h2>
            <p>
                If you have any questions regarding this disclaimer, please contact us at:
                <br />
                📧 Email: <strong>contact@usnewsinsider.com</strong>
                <br />
                📍 Address: US News Insider, 1234 News Street, New York, NY 10001, USA
                <br />
                📞 Phone: +1 (555) 123-4567
            </p>
        </article>
    )
}

export default DisclaimerPage