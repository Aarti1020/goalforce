import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen flex items-center justify-center py-8 px-4 sm:px-10">
      <div className="max-w-3xl bg-white text-gray-900 p-8 rounded-lg shadow-lg">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-lg text-gray-700 mb-8">
          This Privacy Policy explains how we collect, use, and share your personal information when you use our website.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information Collection</h2>
          <p className="text-gray-700">
            We collect personal information that you provide to us directly when using our website, such as your name, email address, and other details.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
          <p className="text-gray-700">
            We use the information we collect to improve our services, personalize your experience, and send you updates related to our website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Sharing Your Information</h2>
          <p className="text-gray-700">
            We do not share your personal information with third parties, except as required by law or to protect our rights and safety.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
          <p className="text-gray-700">
            We implement industry-standard security measures to protect your personal information. However, please be aware that no data transmission method is 100% secure.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Your Rights</h2>
          <p className="text-gray-700">
            You have the right to access, update, or delete your personal information. Please contact us if you wish to exercise any of these rights.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Changes to This Privacy Policy</h2>
          <p className="text-gray-700">
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions or concerns about this Privacy Policy, please contact us at{' '}
            <a href="mailto:support@ourwebsite.com" className="text-blue-600 hover:underline">support@ourwebsite.com</a>.
          </p>
        </section>

        <div className="text-center mt-8">
          <p className="text-gray-600">Last updated: February 6, 2025</p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
