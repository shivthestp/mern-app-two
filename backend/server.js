import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; 

// Environment variables
dotenv.config();

const app = express();
const SERVER_PORT = process.env.SERVER_PORT || 5000;

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mernapptwo'; 

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000'; 

// --- Middleware ---

// CORS कॉन्फ़िगरेशन
// Development के लिए, हम क्लाइंट को Port 3000 से अनुमति दे रहे हैं।
// Production में, NGINX प्रॉक्सी CORS को हैंडल करेगा।
app.use(cors({ 
    origin: CLIENT_URL, 
    credentials: true
}));

// JSON body parsing
app.use(express.json());

// --- Database Connection (Mongoose) ---
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connected successfully!');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1); 
    }
};
connectDB(); 

// --- Routes ---

// API Route: /api/status 

app.get('/api/status', (req, res) => {

    const status = 'Server Running Successfully';
    const serverPort = SERVER_PORT;
    const currentTime = new Date().toISOString();
    
    res.status(200).json({ status, serverPort, currentTime });
});

// Root Route - optional
app.get('/', (req, res) => {
    res.send(`<h1>MERN App Two Backend is Live!</h1><p>API Endpoint: /api/status</p>`);
});

// --- Start Server ---

app.listen(SERVER_PORT, () => {
    console.log(`MERN App Two Server is listening on port ${SERVER_PORT}`);
    console.log(`Access at: http://localhost:${SERVER_PORT}`);
});