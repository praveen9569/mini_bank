import { useState } from "react";
import "./index.css";
import CreateAccount from "./components/CreateAccount";
import Deposit from "./components/Deposit";
import Withdraw from "./components/Withdraw";
import Transfer from "./components/Transfer";
import AccountList from "./components/AccountList";

function App() {
  const [activeTab, setActiveTab] = useState("Accounts");
  // this is used to refresh account list after any action
  const [refresh, setRefresh] = useState(0);

  function handleRefresh() {
    setRefresh(refresh + 1);
  }

  return (
    <>
      <nav>
        <h1>🏦 Online Bank</h1>
        <span>Mini Banking System</span>
      </nav>

      <div className="tabs">
        <button className={activeTab === "Accounts" ? "active" : ""} onClick={() => setActiveTab("Accounts")}>Accounts</button>
        <button className={activeTab === "Create" ? "active" : ""} onClick={() => setActiveTab("Create")}>Create</button>
        <button className={activeTab === "Deposit" ? "active" : ""} onClick={() => setActiveTab("Deposit")}>Deposit</button>
        <button className={activeTab === "Withdraw" ? "active" : ""} onClick={() => setActiveTab("Withdraw")}>Withdraw</button>
        <button className={activeTab === "Transfer" ? "active" : ""} onClick={() => setActiveTab("Transfer")}>Transfer</button>
      </div>

      <main>
        {activeTab === "Accounts" && <AccountList refresh={refresh} />}
        {activeTab === "Create" && <CreateAccount onDone={handleRefresh} />}
        {activeTab === "Deposit" && <Deposit />}
        {activeTab === "Withdraw" && <Withdraw />}
        {activeTab === "Transfer" && <Transfer />}
      </main>
    </>
  );
}

export default App;
