import React from 'react'

const TermsAndConditions = () => {
    const headingStyle = 'text-2xl font-semibold py-4'

    return (
        <article className='py-8 px-14 w-4/5 text-xl'>
            <h1 className='text-4xl font-bold py-8 text-blue-500'>Terms and Conditions</h1>

            <p>
                Welcome to <strong>US News Insider</strong>. By accessing or using our website, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.
            </p>

            <h2 className={`${headingStyle}`}>Use of Our Website</h2>
            <p>
                By using US News Insider, you agree to:
                <br />
                - Use the website for lawful purposes only.
                <br />
                - Not engage in any activity that disrupts or interferes with our services.
                <br />
                - Not attempt to gain unauthorized access to our website or server.
            </p>

            <h2 className={`${headingStyle}`}>Intellectual Property</h2>
            <p>
                All content on US News Insider, including text, images, logos, and graphics, is the property of US News Insider unless otherwise stated. You may not copy, distribute, or reproduce any content without our written permission.
            </p>

            <h2 className={`${headingStyle}`}>User-Generated Content</h2>
            <p>
                If you submit comments, reviews, or other content to our website, you grant us a non-exclusive, royalty-free license to use, modify, and display the content. You are responsible for ensuring that your submissions do not violate any laws or third-party rights.
            </p>

            <h2 className={`${headingStyle}`}>Third-Party Links</h2>
            <p>
                Our website may contain links to third-party websites. We are not responsible for the content, policies, or practices of any third-party sites.
            </p>

            <h2 className={`${headingStyle}`}>Disclaimer of Warranties</h2>
            <p>
                US News Insider provides content for informational purposes only. We make no guarantees about the accuracy, reliability, or completeness of the information on our website.
            </p>

            <h2 className={`${headingStyle}`}>Limitation of Liability</h2>
            <p>
                To the fullest extent permitted by law, US News Insider shall not be liable for any direct, indirect, or consequential damages resulting from your use of our website.
            </p>

            <h2 className={`${headingStyle}`}>Changes to Terms and Conditions</h2>
            <p>
                We reserve the right to update or modify these Terms and Conditions at any time. Continued use of the website after any changes constitutes acceptance of the new terms.
            </p>

            <h2 className={`${headingStyle}`}>Governing Law</h2>
            <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of [Your Country/State]. Any disputes shall be resolved in the applicable courts.
            </p>

            <h2 className={`${headingStyle}`}>Contact Us</h2>
            <p>
                If you have any questions about these Terms and Conditions, please contact us at:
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

export default TermsAndConditions