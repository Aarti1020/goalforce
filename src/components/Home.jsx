import React from 'react';
import { useNavigate } from 'react-router-dom';
import OurMission from './OurMission';
import Achievers from './Achievers';
import PrivacyPolicy from './PrivacyPolicy';
import Footer from './Footer';

const Home = ({users}) => {
  const navigate = useNavigate();

  return (
    <>
    <div className="relative min-h-[calc(100vh-80px)] bg-cover bg-center mt-16" style={{ backgroundImage: 'url(/goalbanner.webp)' }}>
      <div className="absolute inset-0 bg-black opacity-60" />

      <div className="flex justify-center items-center h-full px-4">
      <div className="text-center md:text-left max-w-lg md:max-w-xl mt-40 relative">
  <div className="absolute inset-0 bg-black opacity-40 z-0" /> {/* Lighter overlay */}

  <div className="relative z-10">
  <h1 className="text-2xl md:text-6xl  text-white mb-4 leading-tight normal-case">
    An Opportunity That Rocks.
  </h1>
  <p className="text-xl md:text-2xl text-white mb-6">
    BE YOUR OWN BOSS
  </p>

  <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
   {/* <button
      onClick={() => navigate('/registration')}
      className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg shadow-xl hover:bg-yellow-600 transition-all ease-in-out duration-300"
    >
      Registration
    </button>*/}
    <button
      onClick={() => navigate('/login')}
      className="px-8 py-3 bg-yellow-500 border-2 border-gray-900 text-white font-semibold rounded-lg shadow-xl hover:bg-yellow-600 transition-all ease-in-out duration-300"
    >
      Login
    </button>
  </div>
</div>

</div>

      </div>
     
    </div>
    <OurMission/>
    <Achievers user={users}/>
    <div>
      <Footer/>
    </div>
    </>
  );
};

export default Home;
