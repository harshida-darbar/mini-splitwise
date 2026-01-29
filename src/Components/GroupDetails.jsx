import React, { useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { useLocation, useNavigate } from "react-router-dom";

const GroupDetails = () => {
  const navigate = useNavigate();
  const { state: groupData } = useLocation();
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [paidBy, setPaidBy] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleAddExpense = () => {
    if (!description || !paidBy || selectedFriends.length === 0 || !amount) {
      alert("Please fill all fields and select friends");
      return;
    }
    const paidByFriend = groupData.friends.find((f) => f.id === paidBy);

    const paidByData = { id: paidByFriend.id, name: paidByFriend.name };
    const membersData = groupData.friends
      .filter((f) => selectedFriends.includes(f.id))
      .map((f) => ({ id: f.id, name: f.name }));

    const perPerson = Number(amount) / (membersData.length || 1);
    const balances = membersData.map((member) => {
      if (member.id === paidByData.id) {
        return {
          id: member.id,
          name: member.name,
          balance: Number((Number(amount) - perPerson).toFixed(0)),
        };
      } else {
        return {
          id: member.id,
          name: member.name,
          balance: Number((-perPerson).toFixed(0)),
        };
      }
    });

    const expense = {
      groupId: groupData.id,
      description,
      paidBy: paidByData,
      members: membersData,
      amount: Number(amount),
      balances: balances,
    };

    const oldHistory = JSON.parse(localStorage.getItem("history")) || [];
    oldHistory.push(expense);
    localStorage.setItem("history", JSON.stringify(oldHistory));

    const allGroups = JSON.parse(localStorage.getItem("Groups")) || [];
    console.log(membersData, "membersdata");
    let currentgroup = allGroups.find((f) => groupData.id === f.id);

    currentgroup.friends = currentgroup.friends.map((friend) => {
      if (friend.id === paidByData.id) {
        return {
          id: friend.id,
          name: friend.name,
          balance: Number((Number(amount) - perPerson).toFixed(2)),
        };
      } else {
        return {
          id: friend.id,
          name: friend.name,
          balance: Number((-perPerson).toFixed(2)),
        };
      }
    });
    localStorage.setItem("Groups", JSON.stringify(allGroups));
    alert("Balance Add Expense Successfully............");
    console.log(currentgroup.friends, "updated balances");

    setShowPopup(false);
    setAmount("");
    setSelectedFriends([]);
    setPaidBy("");
    setDescription("");
    setShowForm(false);
  };

  const history = JSON.parse(localStorage.getItem("history")) || [];
  const groupExpenses = history.filter((exp) => exp.groupId === groupData.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#578FCA] p-4 md:p-6 text-white flex items-center justify-between">
        <IoArrowBackOutline
          onClick={() => navigate("/group")}
          className="text-2xl md:text-3xl cursor-pointer hover:bg-white/20 rounded p-1"
        />
        <h1 className="text-lg md:text-2xl font-bold text-center flex-1 capitalize mx-4">
          {groupData?.title}
        </h1>
        <button
          onClick={() => setShowPopup(true)}
          className="bg-white text-[#578FCA] font-medium px-3 py-2 md:px-4 md:py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm md:text-base"
        >
          Add Expense
        </button>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
            <h1 className="text-xl font-bold mb-6 text-gray-800">
              Add New Expense
            </h1>

            <label className="font-semibold text-sm mb-1 block">
              Description
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              type="text"
              placeholder="Lunch"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg outline-none"
            />

            <label className="font-semibold text-sm mb-1 block">Amount</label>
            <input
              type="number"
              placeholder="Amount"
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg outline-none"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label className="font-semibold text-sm mb-1 block">Paid By</label>
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              className="w-full p-3 mb-4 border border-gray-300 rounded-md"
            >
              <option value="">Select friend</option>
              {groupData?.friends.map((friend) => (
                <option key={friend.id} value={friend.id}>
                  {friend.name}
                </option>
              ))}
            </select>

            <label className="font-semibold text-sm mb-1 block">
              Split Between
            </label>
            <div className="flex flex-col gap-2 mb-6">
              {groupData?.friends.map((friend) => (
                <label className="flex items-center gap-2" key={friend.id}>
                  <input
                    type="checkbox"
                    className="form-checkbox h-5 w-5 text-blue-600 rounded"
                    value={friend.id}
                    checked={selectedFriends.includes(friend.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFriends([...selectedFriends, friend.id]);
                      } else {
                        setSelectedFriends(
                          selectedFriends.filter((id) => id !== friend.id),
                        );
                      }
                    }}
                  />
                  <span>{friend.name}</span>
                </label>
              ))}
            </div>

            <p className="text-gray-700 font-semibold mb-4">
              ₹{Math.round(amount / (selectedFriends.length || 1))} per person
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowPopup(false)}
                className="bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddExpense}
                className="bg-[#578FCA] hover:bg-[#4a7bb7] text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Add Expense
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">Balances</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {groupData?.friends?.map((frnd) => (
              <div
                key={frnd.id}
                className="bg-white rounded-lg px-4 py-3 shadow-sm border flex justify-between items-center hover:shadow-md transition-shadow"
              >
                <p className="font-medium text-gray-700">{frnd.name}</p>
                <p
                  className={`font-bold text-lg ${
                    frnd.balance >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{frnd.balance}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-800">Recent Expenses</h2>
          {groupExpenses.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No expenses yet. Add your first expense!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {groupExpenses.map((e, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="mb-3">
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{e.description}</h3>
                    <p className="text-2xl font-bold text-[#578FCA]">₹{e.amount}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-600">
                      <span className="font-medium">Paid by:</span> {e.paidBy.name}
                    </p>
                    <p className="text-gray-600">
                      <span className="font-medium">Split between:</span> {e.members.map((m) => m.name).join(", ")}
                    </p>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t">
                    <p className="font-medium text-sm text-gray-700 mb-2">Balances:</p>
                    <div className="space-y-1">
                      {e.balances.map((b, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-gray-600">{b.name}:</span>
                          <span className={`font-medium ${
                            b.balance >= 0 ? "text-green-600" : "text-red-600"
                          }`}>
                            ₹{b.balance}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupDetails;