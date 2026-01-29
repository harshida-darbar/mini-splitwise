import React, { useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { MdCancel } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function AddGroup() {
  const navigate = useNavigate();
  const [groupName, setGroupName] = useState("");
  const [friendName, setFriendName] = useState("");
  const [friends, setFriends] = useState([]);

  const handleAddFriend = () => {
    if (!friendName.trim()) return;
    const newFriend = {
      id: Date.now(),
      name: friendName.trim(),
      balance: 0,
    };
    setFriends([...friends, newFriend]);
    setFriendName("");
  };

  const handleRemoveFriend = (id) => {
    setFriends(friends.filter((friend) => friend.id !== id));
  };

  const handleCreateGroup = () => {
    if (!groupName.trim() || friends.length === 0) return;
    const newGroup = {
      id: Date.now().toString(),
      title: groupName.trim(),
      friends: friends.map((friend) => ({
      id: friend.id.toString(),
      name: friend.name,
      balance: friend.balance,
      })),
    };
    const savedGroups = JSON.parse(localStorage.getItem("Groups")) || [];
    localStorage.setItem("Groups", JSON.stringify([...savedGroups, newGroup]));
    setGroupName("");
    setFriends([]);
    navigate("/group");
  };

  return (
    <div className="min-h-screen bg-[#F6F6F6]">
      <div className="bg-[#578FCA] p-6">
        <div className="flex items-center gap-4">
          <IoArrowBackOutline
            onClick={() => navigate("/group")}
            className="text-4xl text-white cursor-pointer"
          />
          <div>
            <h1 className="text-3xl text-white font-bold">Create New Group</h1>
            <p className="text-white mt-1">
              Add Friends And Start Splitting Expenses
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <div className="bg-white rounded-xl shadow-md p-8 w-[500px]">
          <label className="font-semibold text-sm">Group Name</label>
          <input
            type="text"
            placeholder="Weekend Trip"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full p-3 mt-2 mb-6 border border-gray-300 rounded-lg outline-none"
          />

          <label className="font-semibold text-sm">Add Friends</label>
          <div className="flex mt-2 mb-4">
            <input
              type="text"
              placeholder="Friend's name"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              className="flex-1 p-3 border border-gray-300 rounded-l-lg outline-none"
            />
            <button
              onClick={handleAddFriend}
              className="bg-[#578FCA] text-white px-4 ml-1 rounded"
            >
              +
            </button>
          </div>

          <div className="mb-6">
            {friends.map((friend) => (
              <div
                key={friend.id}
                className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg 
                mb-2"
              >
                <span>{friend.name}</span>
                <button
                  onClick={() => handleRemoveFriend(friend.id)}
                  className="text-gray-500 font-bold text-lg"
                >
                  <MdCancel />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => navigate("/group")}
              className="bg-gray-200 px-6 py-2 rounded-lg font-medium w-[200px]"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateGroup}
              className="bg-[#578FCA] text-white px-6 py-2 rounded-lg font-medium w-[200px]"
            >
              Create Group
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddGroup;
