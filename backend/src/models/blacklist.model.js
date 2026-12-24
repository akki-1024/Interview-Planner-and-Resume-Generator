const { Schema, model } = require("mongoose");

const blacklistTokenSchema = new Schema({
    token: {
        type: String,
        required: [true, "Token is required"]
    }
}, {
    timestamps: true
});

const tokenBlacklistModel = model("blacklistToken", blacklistTokenSchema);

module.exports = tokenBlacklistModel;