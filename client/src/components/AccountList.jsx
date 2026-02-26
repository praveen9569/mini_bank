import { useEffect, useState } from "react";
import { getAccounts } from "../api";

function AccountList({ refresh }) {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // reload whenever refresh value changes
    useEffect(() => {
        setLoading(true);
        getAccounts()
            .then((data) => {
                setAccounts(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load accounts");
                setLoading(false);
            });
    }, [refresh]);

    return (
        <div className="card">
            <h2>All Accounts</h2>

            {loading && <p className="empty">Loading...</p>}
            {error && <p className="empty" style={{ color: "#c53030" }}>{error}</p>}

            {!loading && !error && accounts.length === 0 && (
                <p className="empty">No accounts yet. Go to Create tab to add one.</p>
            )}

            <div className="acc-list">
                {accounts.map((acc) => (
                    <div key={acc._id} className="acc-item">
                        <div>
                            <div className="name">{acc.holderName}</div>
                            <div className="meta">{acc.accountNo}</div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span className={`kyc-badge ${acc.isKYCVerified ? "yes" : "no"}`}>
                                {acc.isKYCVerified ? "KYC ✓" : "No KYC"}
                            </span>
                            <div className="bal">₹{acc.balance}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AccountList;
