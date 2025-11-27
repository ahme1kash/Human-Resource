const express = require('express');
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const sequelize = require('./db');
const cors = require("cors");
dotenv.config();
const port = process.env.PORT;
require('./src/models/index');
const authRoutes = require("./src/routes/authRoutes");
const employeeRoutes = require("./src/routes/employeeRoutes");
const teamRoutes  = require("./src/routes/teamRoutes");
const teamAssigmentRoutes  = require("./src/routes/teamAssigmentRoutes");
const app = express();
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,

    // allowedHeaders: ["Content-Type", "Authorization"],



    }));
// app.options("*", cors());

app.use(express.json());
app.use(cookieParser());


(async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected");
        console.log("All tables created");
        app.get("/api/test", (req, res) => {
            res.send("Backend API Works");
        });

        app.use("/api/auth", authRoutes);
        app.use("/api/employee", employeeRoutes);
        app.use("/api/team", teamRoutes);
        app.use("/api/teamAssigment", teamAssigmentRoutes);


        app.listen(port, () => console.log(`Server running at port ${port}`));
    } catch (err) {
        console.error("Database connection failed:", err.message);
        process.exit(1);
    }
})();
