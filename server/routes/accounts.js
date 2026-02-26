const express = require("express");
const router = express.Router();
const Account = require("../models/Account");

// get all accounts
router.get("/", async (req, res) => {
    try {
        let accounts = await Account.find().sort({ createdAt: -1 });
        res.json(accounts);
    } catch (err) {
        res.status(500).json({ msg: "Something went wrong" });
    }
});

// create a new account
router.post("/", async (req, res) => {
    let name = req.body.holderName;
    let kyc = req.body.isKYCVerified;

    // basic name check
    if (!name || name.trim().length < 2) {
        return res.status(400).json({ msg: "Holder name must be at least 2 characters" });
    }

    try {
        let newAcc = new Account({
            holderName: name.trim(),
            isKYCVerified: kyc === true || kyc === "true",
            balance: 0,
        });

        await newAcc.save();
        res.status(201).json({ msg: "Account created", account: newAcc });
    } catch (err) {
        if (err.name === "ValidationError") {
            let errMsg = Object.values(err.errors).map((e) => e.message).join(", ");
            return res.status(400).json({ msg: errMsg });
        }
        res.status(500).json({ msg: "Something went wrong" });
    }
});

// deposit money into an account
router.post("/:id/deposit", async (req, res) => {
    let amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
        return res.status(400).json({ msg: "Enter a valid positive amount" });
    }

    try {
        let acc = await Account.findById(req.params.id);
        if (!acc) {
            return res.status(404).json({ msg: "Account not found" });
        }

        acc.balance = acc.balance + amount;
        await acc.save();

        res.json({ msg: "Deposited ₹" + amount + " successfully", account: acc });
    } catch (err) {
        res.status(500).json({ msg: "Something went wrong" });
    }
});

// withdraw money from an account
router.post("/:id/withdraw", async (req, res) => {
    let amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
        return res.status(400).json({ msg: "Enter a valid positive amount" });
    }

    try {
        let acc = await Account.findById(req.params.id);
        if (!acc) {
            return res.status(404).json({ msg: "Account not found" });
        }

        // check if enough balance
        if (acc.balance < amount) {
            return res.status(400).json({ msg: "Insufficient balance" });
        }

        acc.balance = acc.balance - amount;
        await acc.save();

        res.json({ msg: "Withdrawn ₹" + amount + " successfully", account: acc });
    } catch (err) {
        res.status(500).json({ msg: "Something went wrong" });
    }
});

module.exports = router;
