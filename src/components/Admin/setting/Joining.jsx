import React, { useState } from 'react';
import Sidebar from '../../Sidebar';
import { ref, set, getDatabase } from 'firebase/database';  // Import Realtime Database methods

const Joining = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [amount, setAmount] = useState('');  // State to hold the amount being edited
  const [selectedRow, setSelectedRow] = useState(null); // Store selected row to identify which row is being edited
  const [data, setData] = useState([  // Sample data
    { id: 1, amount: 199 },
    { id: 2, amount: 999 },
    { id: 3, amount: 9999 }
  ]);

  // Initialize Firebase Realtime Database reference
  const db = getDatabase();  // You already have this initialized in your Firebase config

  // Function to handle opening the modal and setting the selected row and its amount
  const handleEditClick = (row) => {
    setSelectedRow(row); // Store the whole row object (not just index)
    setAmount(row.amount);  // Set the current amount to the state for editing
    setIsModalOpen(true); // Open the modal for editing
  };

  // Function to handle closing the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRow(null); // Reset the selected row
    setAmount(''); // Clear the input after closing the modal
  };

  // Function to handle saving the edited amount
 const handleSave = async () => {
  if (selectedRow !== null && amount !== '') {
    const newAmount = parseFloat(amount);

    // Ensure the amount is a valid number
    if (isNaN(newAmount)) {
      alert('Please enter a valid amount.');
      return;
    }

    const updatedData = data.map((row) =>
      row.id === selectedRow.id ? { ...row, amount: newAmount } : row
    );

    // Update the data state with the new amount
    setData(updatedData);

    // Reference to the path in Realtime Database
    const amountRef = ref(db, 'joinings/' + selectedRow.id);

    try {
      // Update the amount in Realtime Database
      await set(amountRef, {
        amount: newAmount,
      });
      // Close the modal after saving
      closeModal();
      alert('Plan saved successfully');
    } catch (error) {
      console.error("Error updating data: ", error);
      alert('Error updating the amount.');
    }
  } else {
    alert('Please enter a valid amount.');
  }
};


  return (
    <div className='flex '>
      <Sidebar isAdmin={user ? user.isAdmin : true} />
      <div className="flex flex-col bg-white rounded-lg shadow-md p-6 w-full">
        <h2 className="text-2xl font-bold mb-4 mt-20">Settings Joining</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2 text-left">SI No</th>
                <th className="px-4 py-2 text-left">Joining</th>
                <th className="px-4 py-2 text-left">Deduct_Leadership</th>
                <th className="px-4 py-2 text-left">Deduct_Royalty</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id} className="border-b">
                  <td className="px-4 py-2">{row.id}</td>
                  <td className="px-4 py-2">{row.amount}.00</td>
                  <td className="px-4 py-2">0.00</td>
                  <td className="px-4 py-2">0.00</td>
                  <td className="px-4 py-2">
                    <button
                      className="bg-purple-800 hover:bg-purple-900 text-white font-bold py-1 px-2 rounded"
                      onClick={() => handleEditClick(row)} // Pass the full row object
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for editing amount */}
      {isModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
            <h3 className="text-xl font-bold mb-4">Edit Amount</h3>
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount</label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                placeholder="Enter amount"
              />
            </div>
            <div className="mt-4 flex justify-end">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button
                className="bg-purple-800 text-white px-4 py-2 rounded"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Joining;
