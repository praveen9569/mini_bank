import { useState } from "react";
import { transfer } from "../api";

function Transfer() {
    const [senderNo, setSenderNo] = useState("");
    const [receiverNo, setReceiverNo] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();

        // simple checks before calling API
        if (!senderNo.trim()) {
            setResult({ ok: false, msg: "Enter sender account number" });
            return;
        }
        if (!receiverNo.trim()) {
            setResult({ ok: false, msg: "Enter receiver account number" });
            return;
        }
        if (!amount || Number(amount) <= 0) {
            setResult({ ok: false, msg: "Enter a valid amount" });
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            let data = await transfer({
                senderAccNo: senderNo.trim().toUpperCase(),
                receiverAccNo: receiverNo.trim().toUpperCase(),
                amount: Number(amount),
            });

            // only show sender balance, not receiver's
            let msg = data.msg + "\nYour remaining balance: ₹" + data.sender.balance;
            setResult({ ok: true, msg: msg });

            setSenderNo("");
            setReceiverNo("");
            setAmount("");
        } catch (err) {
            setResult({ ok: false, msg: err.message });
        }

        setLoading(false);
    }

    return (
        <div className="card">
            <h2>Transfer Money</h2>
            <p style={{ fontSize: "0.82rem", color: "#718096", marginBottom: 16 }}>
                ⚠️ Sender must be KYC verified and have enough balance.
            </p>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label>Sender Account No</label>
                    <input
                        type="text"
                        placeholder="e.g. ACC-1234"
                        value={senderNo}
                        onChange={(e) => setSenderNo(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label>Receiver Account No</label>
                    <input
                        type="text"
                        placeholder="e.g. ACC-5678"
                        value={receiverNo}
                        onChange={(e) => setReceiverNo(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        min="1"
                        placeholder="e.g. 3000"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? "Transferring..." : "Transfer"}
                </button>
            </form>

            {/* show result after transfer */}
            {result && (
                <div className={`result ${result.ok ? "ok" : "err"}`} style={{ whiteSpace: "pre-line" }}>
                    {result.msg}
                </div>
            )}
        </div>
    );
}

export default Transfer;
