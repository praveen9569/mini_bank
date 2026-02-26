const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// a simple function to make api calls
async function callApi(url, method, body) {
    let options = {
        method: method || "GET",
        headers: { "Content-Type": "application/json" },
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    let response = await fetch(BASE_URL + url, options);
    let data = await response.json();

    if (!response.ok) {
        throw new Error(data.msg || "Something went wrong");
    }

    return data;
}

export function getAccounts() {
    return callApi("/accounts", "GET");
}

export function createAccount(body) {
    return callApi("/accounts", "POST", body);
}

export function deposit(id, amount) {
    return callApi("/accounts/" + id + "/deposit", "POST", { amount: amount });
}

export function withdraw(id, amount) {
    return callApi("/accounts/" + id + "/withdraw", "POST", { amount: amount });
}

export function transfer(body) {
    return callApi("/transfer", "POST", body);
}
