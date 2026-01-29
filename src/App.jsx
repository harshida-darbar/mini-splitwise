import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Group from "./Components/Group";
import AddGroup from "./Components/AddGroup";
import GroupDetails from "./Components/GroupDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Group />} />
          <Route path="/group" element={<Group />} />
          <Route path="/addgroup" element={<AddGroup />} />
          <Route path="/groupdetails" element={<GroupDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
