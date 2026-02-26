import { useState, useEffect } from "react";
import { getAccounts, deposit } from "../api";

function Deposit() {
    const [accounts, setAccounts] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    // load accounts when page opens
    useEffect(() => {
        getAccounts()
            .then((data) => setAccounts(data))
            .catch(() => { });
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!selectedId) {
            setResult({ ok: false, msg: "Please select an account" });
            return;
        }

        if (!amount || Number(amount) <= 0) {
            setResult({ ok: false, msg: "Please enter a valid amount" });
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            let data = await deposit(selectedId, Number(amount));
            setResult({ ok: true, msg: data.msg + " | New Balance: ₹" + data.account.balance });
            setAmount("");
            // reload account list to show updated balance
            getAccounts().then((data) => setAccounts(data)).catch(() => { });
        } catch (err) {
            setResult({ ok: false, msg: err.message });
        }

        setLoading(false);
    }

    return (
        <div className="card">
            <h2>Deposit Money</h2>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label>Select Account</label>
                    <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                        <option value="">-- Choose account --</option>
                        {accounts.map((acc) => (
                            <option key={acc._id} value={acc._id}>
                                {acc.holderName} ({acc.accountNo}) — ₹{acc.balance}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="field">
                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        min="1"
                        placeholder="e.g. 5000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? "Processing..." : "Deposit"}
                </button>
            </form>

            {result && (
                <div className={`result ${result.ok ? "ok" : "err"}`}>
                    {result.msg}
                </div>
            )}
        </div>
    );
}

export default Deposit;
