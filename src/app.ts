import express from 'express';
import { json, urlencoded } from 'body-parser';
import dotenv from 'dotenv';
import path from 'path'; // Import the path module
import { setPaymentRoutes } from './routes/paymentRoutes';
import { setProductRoutes } from './routes/productRoutes';
import { setAuthRoutes } from './routes/authRoutes';
import { setAdminRoutes } from './routes/adminRoutes';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use(urlencoded({ extended: true })); // For form data from PhonePe redirect

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '..', 'public')));

setAuthRoutes(app);
setAdminRoutes(app);
setPaymentRoutes(app);
setProductRoutes(app);

// The root path '/' will now serve index.html from the public folder automatically

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});