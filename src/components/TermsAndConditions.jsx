import React from "react";
import { useNavigate } from "react-router-dom"; // Step 1: Import useNavigate

const TermsAndConditions = () => {
  const navigate = useNavigate(); // Step 2: Create the navigate function

  const handleAgreeClick = () => {
    navigate("/login"); // Step 3: Navigate to the login page
  };

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-5">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Terms and Conditions</h1>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold">1. Introduction</h2>
            <p className="text-gray-700">
              Welcome to our website. These terms and conditions outline the rules and regulations for the use of our
              website and services. By accessing or using the site, you agree to comply with these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">2. User Responsibilities</h2>
            <p className="text-gray-700">
              You agree to use this website in accordance with applicable laws and regulations. You should not engage
              in any activity that could harm, disrupt, or misuse the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">3. Privacy Policy</h2>
            <p className="text-gray-700">
              Your privacy is important to us. Please review our Privacy Policy for details on how we collect, use, and
              protect your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">4. Limitation of Liability</h2>
            <p className="text-gray-700">
              We are not liable for any damages arising from the use of this website. You use the site at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">5. Changes to Terms</h2>
            <p className="text-gray-700">
              We reserve the right to update or modify these terms at any time. Please check this page regularly for any
              changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">6. Governing Law</h2>
            <p className="text-gray-700">
              These terms and conditions are governed by the laws of your country, and any disputes will be subject to
              the jurisdiction of the appropriate courts.
            </p>
          </section>
        </div>

        <div className="mt-8">
          <button
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
            onClick={handleAgreeClick} // Step 4: Attach the handleAgreeClick function to the button's onClick
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
