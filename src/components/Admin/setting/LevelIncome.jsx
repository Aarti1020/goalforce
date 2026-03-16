import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { ref, set, get, remove } from 'firebase/database';
import Sidebar from '../../Sidebar';

const LevelIncome = ({ user }) => {
  const [levels, setLevels] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLevel, setNewLevel] = useState("");
  const [currentLevel, setCurrentLevel] = useState("");
  const [newBonus, setNewBonus] = useState("");
  const [editingLevelId, setEditingLevelId] = useState(null);
  const [referralLimit, setReferralLimit] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [filteredLevels, setFilteredLevels] = useState({
    plan199: [],
    plan999: [],
    plan9999: []
  });

  // Function to get the next index for a specific plan
  const getNextIndex = (planType, levels) => {
    const planLevels = levels.filter(level => level.plan === planType);
    return planLevels.length > 0 
      ? Math.max(...planLevels.map(level => parseInt(level.index))) + 1 
      : 1;
  };

  const fetchLevels = async () => {
    try {
      const levelsRef = ref(db, 'adminLevels');
      const snapshot = await get(levelsRef);
      if (snapshot.exists()) {
        const levelsData = snapshot.val();
        
        const categorizedLevels = Object.values(levelsData).map(level => ({
          ...level,
          levelCategory:level.levelCategory,
        }));

        // Filter levels based on plans
        const plan199 = categorizedLevels.filter(level => level.plan === '199')
          .sort((a, b) => a.index - b.index);
        const plan999 = categorizedLevels.filter(level => level.plan === '999')
          .sort((a, b) => a.index - b.index);
        const plan9999 = categorizedLevels.filter(level => level.plan === '9999')
          .sort((a, b) => a.index - b.index);

        setFilteredLevels({
          plan199,
          plan999,
          plan9999
        });
        
        setLevels(categorizedLevels);
      }
    } catch (error) {
      console.error("Error fetching levels:", error);
    }
  };

  // const getLevelCategory = (limit) => {
  //   if (limit <= 5) return 'Basic Plan';
  //   if (limit <= 10) return 'Advanced Plan';
  //   return 'Premium Plan';
  // };

  useEffect(() => {
    fetchLevels();
  }, []);

  const openModal = (levelId = null) => {
    if (levelId) {
      const levelToEdit = levels.find(level => level.id === levelId);
      if (levelToEdit) {
        setNewLevel(levelToEdit.level.replace('Level ', ''));
        setNewBonus(levelToEdit.bonus);
        setReferralLimit(levelToEdit.referralLimit);
        setSelectedPlan(levelToEdit.plan);
        setEditingLevelId(levelId);
        setCurrentLevel(levelToEdit.referralLimit);
      }
    } else {
      setNewLevel("");
      setNewBonus("10%");
      setReferralLimit("");
      setSelectedPlan('');
      setEditingLevelId(null);
      setCurrentLevel("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // const saveLevel = async () => {
  //   if (!selectedPlan) {
  //     alert("Please select a plan");
  //     return;
  //   }

  //   let newIndex;
  //   if (editingLevelId) {
  //     const existingLevel = levels.find(level => level.id === editingLevelId);
  //     newIndex = existingLevel.index; // Keep the same index when editing
  //   } else {
  //     newIndex = getNextIndex(selectedPlan, levels);
  //   }

  //   const newLevelData = {
  //     id: editingLevelId || `${selectedPlan}-${Date.now()}`,
  //     index: newIndex,
  //     level: `Level ${newLevel}`,
  //     bonus: newBonus,
  //     referralLimit: parseInt(referralLimit),
  //     plan: selectedPlan,
  //     levelCategory: getLevelCategory(parseInt(referralLimit)),
  //     currentLevel: currentLevel,
  //   };

  //   try {
  //     await set(ref(db, `adminLevels/${newLevelData.id}`), newLevelData);
  //     await fetchLevels();
  //     closeModal();
  //   } catch (error) {
  //     console.error("Error saving level:", error);
  //     alert("Error saving level. Please try again.");
  //   }
  // };
const saveLevel = async () => {
  if (!selectedPlan) {
    alert("Please select a plan");
    return;
  }

  let newIndex;
  if (editingLevelId) {
    const existingLevel = levels.find(level => level.id === editingLevelId);
    newIndex = existingLevel.index; // Keep the same index when editing
  } else {
    newIndex = getNextIndex(selectedPlan, levels);
  }

  // Dynamically determine the levelCategory based on selected plan
  let levelCategory = "";
  if (selectedPlan === "199") {
    levelCategory = "Bronze";
  } else if (selectedPlan === "999") {
    levelCategory = "Silver";
  } else if (selectedPlan === "9999") {
    levelCategory = "Gold";
  }

  const newLevelData = {
    id: editingLevelId || `${selectedPlan}-${Date.now()}`,
    index: newIndex,
    level: `Level ${newLevel}`,
    bonus: newBonus,
    referralLimit: parseInt(referralLimit),
    plan: selectedPlan,
    levelCategory: levelCategory, // Set the category based on selected plan
    currentLevel: `Level ${newLevel}`,
  };

  try {
    await set(ref(db, `adminLevels/${newLevelData.id}`), newLevelData);
    await fetchLevels();
    closeModal();
    alert('save successfully')
  } catch (error) {
    console.error("Error saving level:", error);
    alert("Error saving level. Please try again.");
  }
};



  const deleteLevel = async (id) => {
    try {
      await remove(ref(db, `adminLevels/${id}`));
      // After deletion, re-fetch all levels to update indices
      await fetchLevels();
      alert('Deleted Successfully')
    } catch (error) {
      console.error("Error deleting level:", error);
    }
  };

  const renderLevelTable = (planLevels, planTitle) => (
    <div className="overflow-x-auto">
      <h1 className="text-2xl text-purple-500 font-semibold p-4">{planTitle}</h1>
      <button className="bg-purple-800 rounded p-2 text-white m-2" onClick={() => openModal()}>
        Add Level
      </button>

      <table className="w-full border-collapse border border-blue-100">
        <thead>
          <tr className="bg-gray-200 text-center">
            <th className="px-4 py-2 text-center">SI No</th>
            <th className="px-4 py-2 text-center">Level</th>
            <th className="px-4 py-2 text-center">Bonus(%)</th>
            <th className="px-4 py-2 text-center">Limits</th>
            <th className="px-4 py-2 text-center">Category</th>
            <th className="px-4 py-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {planLevels.map((level) => (
            <tr key={level.id} className="border-b">
              <td className="px-4 py-2 text-center">{level.index}</td>
              <td className="px-4 py-2 text-center">{level.level}</td>
              <td className="px-4 py-2 text-center">{level.bonus}</td>
              <td className="px-4 py-2 text-center">{level.referralLimit}</td>
              <td className="px-4 py-2 text-center">{level.levelCategory}</td>
              <td className="px-4 py-2 text-center">
                <button
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                  onClick={() => openModal(level.id)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded ml-2"
                  onClick={() => deleteLevel(level.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row">
      <Sidebar isAdmin={user ? user.isAdmin : true} />
      <div className="bg-white rounded-lg shadow-md p-6 w-full md:w-3/3">
        <h2 className="text-2xl font-bold mb-4">Settings Level</h2>

        {renderLevelTable(filteredLevels.plan199, "RS. 199.00 LEVEL SETTINGS")}
        {renderLevelTable(filteredLevels.plan999, "RS. 999.00 LEVEL SETTINGS")}
        {renderLevelTable(filteredLevels.plan9999, "RS. 9999.00 LEVEL SETTINGS")}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-11/12 md:w-1/3">
              <h2 className="text-xl font-semibold mb-4">
                {editingLevelId ? 'Edit Level' : 'Add New Level'}
              </h2>
              <input
                type="text"
                placeholder="Level (e.g., 99, 999)"
                className="border p-2 mb-4 w-full"
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value)}
              />
              <input
                type="number"
                value={referralLimit}
                onChange={(e) => {
                  const newLimit = e.target.value;
                  setReferralLimit(newLimit);
                  setCurrentLevel(newLimit);
                }}
                className="border p-2 mb-4 w-full"
                placeholder="Referral Limit"
              />
              <input
                className="border p-2 mb-4 w-full"
                value={newBonus}
                onChange={(e) => setNewBonus(e.target.value)}
                placeholder="Enter Bonus in percentage(%)"
              />
              <select
                className="border p-2 mb-4 w-full"
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
              >
                <option value="">Please Select Plan</option>
                <option value="199">RS. 199 Plan</option>
                <option value="999">RS. 999 Plan</option>
                <option value="9999">RS. 9999 Plan</option>
              </select>

              <div className="flex justify-end space-x-2">
                <button 
                  className="bg-gray-500 text-white px-4 py-2 rounded" 
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button 
                  className="bg-green-500 text-white px-4 py-2 rounded" 
                  onClick={saveLevel}
                >
                  {editingLevelId ? 'Save Changes' : 'Add Level'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LevelIncome;