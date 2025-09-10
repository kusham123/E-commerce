require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoutes")
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// connect DB
connectDB();

app.use(cors({
  origin: 'http://localhost:3000',  // Allow requests only from localhost:3000
  credentials: true
}));

app.get('/', (req, res) => {
  res.status(200).json({message:"First App",
    status:"server runninr......"
  })
   
});
app.use("/api/auth/",authRoute)


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
//   console.log(`API Documentation: http://localhost:${PORT}/api-docs`);
});