const express = require("express");
const router = express.Router();
const Account = require("../models/Account");

// transfer money from one account to another
router.post("/", async (req, res) => {
    let senderAccNo = req.body.senderAccNo;
    let receiverAccNo = req.body.receiverAccNo;
    let amount = Number(req.body.amount);

    // check all fields are provided
    if (!senderAccNo || !receiverAccNo || !amount) {
        return res.status(400).json({ msg: "Please fill all fields" });
    }

    if (amount <= 0) {
        return res.status(400).json({ msg: "Amount must be greater than 0" });
    }

    // sender and receiver should be different
    if (senderAccNo === receiverAccNo) {
        return res.status(400).json({ msg: "Sender and receiver cannot be the same account" });
    }

    try {
        let sender = await Account.findOne({ accountNo: senderAccNo });
        if (!sender) {
            return res.status(404).json({ msg: "Sender account not found" });
        }

        let receiver = await Account.findOne({ accountNo: receiverAccNo });
        if (!receiver) {
            return res.status(404).json({ msg: "Receiver account not found" });
        }

        // KYC check - sender must be verified
        if (sender.isKYCVerified === false) {
            return res.status(403).json({ msg: "Sender is not KYC verified. Transfer not allowed." });
        }

        // balance check
        if (sender.balance < amount) {
            return res.status(400).json({
                msg: "Insufficient balance. Available: ₹" + sender.balance + ", Tried: ₹" + amount,
            });
        }

        // do the transfer
        sender.balance = sender.balance - amount;
        receiver.balance = receiver.balance + amount;

        await sender.save();
        await receiver.save();

        res.json({
            msg: "Transferred ₹" + amount + " from " + sender.holderName + " to " + receiver.holderName,
            sender: { accountNo: sender.accountNo, balance: sender.balance },
            receiver: { accountNo: receiver.accountNo, balance: receiver.balance },
        });
    } catch (err) {
        res.status(500).json({ msg: "Something went wrong" });
    }
});

module.exports = router;
