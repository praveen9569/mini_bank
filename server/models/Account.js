const mongoose = require("mongoose");

// simple function to create account number like ACC-4523
function makeAccNo() {
    let num = Math.floor(1000 + Math.random() * 9000);
    return "ACC-" + num;
}

const accountSchema = new mongoose.Schema(
    {
        accountNo: {
            type: String,
            unique: true,
            default: makeAccNo,
        },
        holderName: {
            type: String,
            required: [true, "Holder name is required"],
            trim: true,
            minlength: [2, "Name should be at least 2 characters"],
        },
        balance: {
            type: Number,
            default: 0,
        },
        isKYCVerified: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Account", accountSchema);
