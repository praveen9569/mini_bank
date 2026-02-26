import { useState } from "react";
import { createAccount } from "../api";

function CreateAccount({ onDone }) {
    const [name, setName] = useState("");
    const [kyc, setKyc] = useState(false);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();

        // simple frontend check before calling API
        if (!name.trim()) {
            setResult({ ok: false, msg: "Please enter holder name" });
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            let data = await createAccount({ holderName: name.trim(), isKYCVerified: kyc });
            setResult({ ok: true, msg: "Account created! Account No: " + data.account.accountNo });
            setName("");
            setKyc(false);
            onDone(); // refresh the accounts list
        } catch (err) {
            setResult({ ok: false, msg: err.message });
        }

        setLoading(false);
    }

    return (
        <div className="card">
            <h2>Create New Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label>Holder Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Rahul Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="checkbox-row">
                    <input
                        id="kyc"
                        type="checkbox"
                        checked={kyc}
                        onChange={(e) => setKyc(e.target.checked)}
                    />
                    <label htmlFor="kyc">KYC Verified</label>
                </div>
                <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Account"}
                </button>
            </form>

            {/* show success or error message */}
            {result && (
                <div className={`result ${result.ok ? "ok" : "err"}`}>
                    {result.msg}
                </div>
            )}
        </div>
    );
}

export default CreateAccount;
