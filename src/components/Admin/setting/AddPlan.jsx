// AddPlan.js
import React, {useEffect, useState } from "react";
import { db,set,ref,} from "../../firebase"; // Import firebase db
import { doc, setDoc } from "firebase/firestore";
import { get,remove} from 'firebase/database'; // Import Firebase methods
import Sidebar from '../../Sidebar';

// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// Set up Toast notifications
// toast.configure();

const AddPlan = ({user}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

 const handleSubmit = async (e) => {
  e.preventDefault();
 const planId = title
  .toLowerCase()  // Convert to lowercase
  .replace(/\s+/g, "-")  // Replace spaces with hyphens
  .split("")  // Split string into individual characters
  .reduce((acc, char) => acc + char.charCodeAt(0), 0);  // Sum the charCodeAt of each character

  try {
    // Get a reference to the plan document
    const planRef = ref(db, `plans/${planId}`); 

    // Use set to specify the plan's details in the database
    await set(planRef, {
      title,
      description,
      price,
    });

    alert("Plan added successfully!");
    setTitle("");
    setDescription("");
    setPrice("");
  } catch (error) {
    alert("Error adding plan!");
  }
};
const [planDetails, setPlanDetails] = useState([]); // State to store an array of plans

  // Fetch plan details when component mounts
  useEffect(() => {
    fetchPlanDetails(); // Fetch plan details on component mount
  }, []); // Empty dependency array to run only once

  // Fetch plan details from the database
 // Fetch plan details from the database
const fetchPlanDetails = () => {
  const plansRef = ref(db, 'plans'); // Get the reference for all plans
  get(plansRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        const fetchedPlans = snapshot.val(); // Get all plans from the database
        const plansArray = Object.keys(fetchedPlans).map((key) => ({
          id: key, // Add the unique key as the id for each plan
          ...fetchedPlans[key], // Spread the plan's details
        }));
        setPlanDetails(plansArray); // Set the array of plan details
      } else {
        console.error('No plans found');
      }
    })
    .catch((error) => {
      console.error('Error fetching plan details:', error);
    });
};

// Update handleDelete to pass the correct planId
const handleDelete = async (planId) => {
  try {
    const planRef = ref(db, `plans/${planId}`);
    await remove(planRef); // Remove the plan from Firebase
    alert("Plan deleted successfully!");
    fetchPlanDetails(); // Refresh the list after deletion
  } catch (error) {
    alert("Error deleting plan!");
  }
};

  return (
    <div className='flex '>
    <Sidebar isAdmin={user ? user.isAdmin : true} />
   <div className="max-w-screen-xl mt-40 mx-auto  p-2">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
    {/* Left Column - Add Plan Form */}
    <div className="max-w-lg mx-auto p-16 bg-purple-800 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-5 text-center text-white">Add Plan</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-white">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Enter Title"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-white">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder="Enter Description"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="block text-white">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            placeholder="Enter Amount"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-cyan-600 text-white py-2 rounded-lg hover:bg-cyan-700 transition duration-200"
        >
          Add Plan
        </button>
      </form>
    </div>

    {/* Right Column - Added Plans */}
    <div className="text-center font-semibold text-purple-800">
      <h1 className="text-center p-5 text-2xl">Added Plans</h1>
      {planDetails.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {planDetails.map((plan, index) => (
            <div
              key={index}
              className="border border-gray-200 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">{plan.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
              <p className="text-xl text-green-600 font-bold mb-5">{`Rs ${plan.price}`}</p>
                <button
                    onClick={() => handleDelete(plan.id)}
                    className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition duration-200"
                  >
                    Delete Plan
                  </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No added plans</p>
      )}
    </div>
  </div>
</div>
</div>
    
  );
};

export default AddPlan;
