const mongoose = require("mongoose");

mongoose.connection.on("disconnected", () => console.log("MongoDB disconnected"));
mongoose.connection.on("reconnected", () => console.log("MongoDB reconnected"));
mongoose.connection.on("error", (err) => console.error("MongoDB error:", err.message));

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongo db connected successfully");
    } catch (error) {
        console.error("mongo db connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;