import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative h-64 bg-gray-900">
        <div className="absolute inset-0">
          <img
            src="/api/placeholder/1400/300"
            alt="Welding sparks background"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="relative h-full flex flex-col justify-center px-8 max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-4">About us</h1>
          {/* Breadcrumb Navigation */}
          <nav className="text-white">
            <ol className="flex items-center space-x-2">
              <li>
                <a href="/" className="hover:text-gray-300">Home</a>
              </li>
              <li>
                <span className="mx-2 text-gray-400">&gt;</span>
              </li>
              <li>
                <span className="text-yellow-500">About us</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="py-16 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 border-b-2 border-yellow-500 pb-2 inline-block">
              About US
            </h2>
            <p className="text-gray-700 leading-relaxed">
              GoalForce is committed to high standards of networking business which is an expression of our core value on 'stewardship'. This is because we fervently believe that we work effectively for the well-being of businessman. GoalForce continually strives to maintain high national and international standards of professional competence and is accountable through appropriate structures for achieving these standards.We have our policies, procedures, systems, practices, work culture and audits well in place to reflect our commitment to accountability and transparency. As part of Smile to Wealth organization.
            </p>
          </div>

          {/* Image Section */}
          <div className="border-4 border-yellow-400 p-2">
            <img
              src="/goalforceAboutusimage.webp"
              
              className="w-full h-auto shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;