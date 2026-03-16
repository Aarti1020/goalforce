import React, { useEffect, useState } from 'react';
import { get, ref } from 'firebase/database'; // Import Firebase methods
import { db } from './firebase'; // Import the Firebase DB instance

const PlanCard = () => {
  const [planDetails, setPlanDetails] = useState([]); // State to store an array of plans

  // Fetch plan details when component mounts
  useEffect(() => {
    fetchPlanDetails(); // Fetch plan details on component mount
  }, []); // Empty dependency array to run only once

  // Fetch plan details from the database
  const fetchPlanDetails = () => {
    const plansRef = ref(db, 'plans'); // Correct reference for all plans in the 'plans' node
    get(plansRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const fetchedPlans = snapshot.val(); // Get all plans from the database
          const plansArray = Object.values(fetchedPlans); // Convert the object to an array of plans
          setPlanDetails(plansArray); // Set the array of plan details
        } else {
          console.error('No plans found');
        }
      })
      .catch((error) => {
        console.error('Error fetching plan details:', error);
      });
  };

  return (
    <div className="p-14 text-center mt-40 md:mt-20">
      {planDetails.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {planDetails.map((plan, index) => (
            <div key={index} className="border border-gray-200 p-6 mt-20 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">{plan.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
              <p className="text-xl text-green-600 font-bold mb-5">Rs {plan.price}</p>
              <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300">
                Purchase
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">Loading...</p> // Show loading if no plan details are available
      )}
    </div>
  );
};

export default PlanCard;
