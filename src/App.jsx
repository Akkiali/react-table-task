import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AccountList from "./pages/AccountList";
import AddAccount from "./pages/AddAccount";

function App() {
  return (
    <BrowserRouter>

      <Sidebar />

      <div className="main-area">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/accounts" element={<AccountList />} />
            <Route path="/accounts/add" element={<AddAccount />} />
          </Routes>
        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;