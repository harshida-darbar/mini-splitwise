import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Group() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  useEffect(() => {
    const savedMembers = JSON.parse(localStorage.getItem("Groups")) || [];
    setGroups(savedMembers);
  }, []);
  return (
    <div className="min-h-screen bg-[#F6F6F6]">
      <div className="bg-[#578FCA] p-6 text-center text-white">
        <h1 className="text-4xl font-bold mt-7">Mini SplitWise App</h1>
        <p className="mt-2">Split Expenses With Friends And Keep Track Of Who Owes What</p>
      </div>

      <div className="p-12">
        <div className="flex justify-between items-center">
          <h1 className="font-semibold text-2xl">Group List</h1>
          <button
            onClick={() => navigate("/addgroup")}
            className="font-semibold bg-[#578FCA] w-[200px] h-[50px] rounded text-white"
          >
            + Create Group
          </button>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-6">
          {groups?.map((e, index) => (
            <div onClick={()=>navigate("/groupdetails",{state:e})} key={index} 
            className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-bold">{e.title}</h2>
              <p className="text-gray-600">{e?.friends?.length} members</p>
              <ul className="mt-2 list-disc list-inside text-gray-700">
                {e?.friends?.map((friend) => (
                  <li key={friend.id}>
                    {friend.name} (Balance: {friend.balance})
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Group;
