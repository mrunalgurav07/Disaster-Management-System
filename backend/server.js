const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/rainfall', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log("✅ MongoDB connected");
}).catch(err => {
    console.error("❌ MongoDB connection error:", err);
});

// ------------ Schemas ------------ //

// ------------ Daily Rainfall Schema ----------- //

const dailyRainSchema = new mongoose.Schema({
    year: {
        type: Number,
        required: true,
        min: 1900
    },
    date: {
        type: Date,
        required: true
    },
    taluka: {
        type: String,
        required: true,
        trim: true
    },
    mandal: {
        type: String,
        required: true,
        trim: true
    },
    rainfall: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true // Adds createdAt and updatedAt timestamps
});

const DailyRain = mongoose.model('DailyRain', dailyRainSchema);

// Prapatra1 Schema
const prapatra1Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    dead: Number,
    eligible: Number,
    helpno: Number,
    late: Number,
    help: Number,
    reason: String,
});

const Prapatra1 = mongoose.model('Prapatra1', prapatra1Schema);

// Prapatra2 Schema
const prapatra2Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    col1_total: Number,
    col1_eligible: Number,
    col1_aid: Number,
    col2_total: Number,
    col2_eligible: Number,
    col2_aid: Number,
    col3_total: Number,
    col3_eligible: Number,
    col3_aid: Number,
    col4_total: Number,
    col4_eligible: Number,
    col4_aid: Number,
});

const Prapatra2 = mongoose.model('Prapatra2', prapatra2Schema);

// Prapatra3 Schema
const prapatra3Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    col1_total: Number, // कुकुट पक्षी (Poultry birds)
    col1_eligible: Number,
    col1_aid: Number,
    col2_total: Number, // इतर लहान जनावरे (Other small animals)
    col2_eligible: Number,
    col2_aid: Number,
    col3_total: Number, // मोठी जनावरे (Large animals)
    col3_eligible: Number,
    col3_aid: Number,
    col4_total: Number, // इतर (Other)
    col4_eligible: Number,
    col4_aid: Number,
});

const Prapatra3 = mongoose.model('Prapatra3', prapatra3Schema);

// Prapatra4 Schema
const prapatra4Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    flood: Number,
    landslide: Number,
    lightning: Number,
    other: Number,
});

const Prapatra4 = mongoose.model('Prapatra4', prapatra4Schema);

// Prapatra5 Schema
const prapatra5Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    public: Number,
    damage: Number,
    private: Number,
});

const Prapatra5 = mongoose.model('Prapatra5', prapatra5Schema);

// Prapatra6 Schema
const prapatra6Schema = new mongoose.Schema({
    id: Number,
    taluka: String,
    date: Date,
    totalFamilies: Number, 
    affectedIndividuals: Number, 
    aidProvided: Number, 
});
const Prapatra6 = mongoose.model('Prapatra6', prapatra6Schema);

// Profile Schema
const profileSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    tehsil: String,
    fname: String,
    mname: String,
    lname: String,
    mobile1: String,
    mobile2: String,
    mobile3: String,
    email: String,
});

const Profile = mongoose.model('Profile', profileSchema);

// User Schema
const userSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    password: String,
});

const User = mongoose.model('User', userSchema);

// ------------ Profile Routes ------------ //

// Get profile by username
app.get('/api/profile/:username', async (req, res) => {
    try {
        const profile = await Profile.findOne({ username: req.params.username });
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching profile");
    }
});

// Update or create profile
app.put('/api/profile/:username', async (req, res) => {
    try {
        const updatedProfile = await Profile.findOneAndUpdate(
            { username: req.params.username },
            req.body,
            { new: true, upsert: true }
        );
        res.json(updatedProfile);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating profile");
    }
});

// Insert default profile if not exists
const insertDefaultProfile = async () => {
    try {
        const existing = await Profile.findOne({ username: 'kagal' });
        if (!existing) {
            await new Profile({
                username: 'kagal',
                tehsil: 'कागल',
                fname: 'Bharti',
                mname: 'Chougale',
                lname: 'Chougale',
                mobile1: '8888777788',
                mobile2: '8888777788',
                mobile3: '8888777788',
                email: 'demo@svlautomations.in',
            }).save();
            console.log("✅ Default profile created");
        }
    } catch (err) {
        console.error("❌ Error creating default profile:", err);
    }
};

// ------------ Login ------------ //
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (user && user.password === password) {
            res.status(200).json({ message: 'Login successful' });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Server error during login' });
    }
});

app.put('/api/change-password', async (req, res) => {
    const { username, newPassword } = req.body;

    try {
        const user = await User.findOneAndUpdate(
            { username },
            { password: newPassword },
            { new: true }
        );

        if (user) {
            res.json({ message: 'Password updated successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (err) {
        console.error('Error updating password:', err);
        res.status(500).json({ message: 'Server error' });
    }
});

// ------------ Daily Rainfall Routes ------------ //

// Get all daily rainfall entries
app.get('/api/dailyrain', async (req, res) => {
    try {
        const data = await DailyRain.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching daily rainfall data");
    }
});

// Create new daily rainfall entry
app.post('/api/dailyrain', async (req, res) => {
    try {
        const newEntry = new DailyRain(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding daily rainfall entry");
    }
});

// Update daily rainfall entry by ID
app.put('/api/dailyrain/:id', async (req, res) => {
    try {
        // Mongoose uses _id by default for document IDs
        const updated = await DailyRain.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ message: 'Daily rainfall entry not found' });
        }
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating daily rainfall entry");
    }
});

// Delete daily rainfall entry by ID
app.delete('/api/dailyrain/:id', async (req, res) => {
    try {
        const deleted = await DailyRain.deleteOne({ _id: req.params.id });
        if (deleted.deletedCount === 0) {
            return res.status(404).json({ message: 'Daily rainfall entry not found' });
        }
        res.status(200).json({ message: "Daily rainfall entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting daily rainfall entry");
    }
});

// ------------ Prapatra1 Routes ------------ //

// Get all entries
app.get('/api/prapatra1', async (req, res) => {
    try {
        const data = await Prapatra1.find();
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching data");
    }
});

// Create new entry
app.post('/api/prapatra1', async (req, res) => {
    try {
        const newEntry = new Prapatra1(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error adding entry");
    }
});

// Update entry by ID
app.put('/api/prapatra1/:id', async (req, res) => {
    try {
        const updated = await Prapatra1.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating entry");
    }
});

// Delete entry by ID
app.delete('/api/prapatra1/:id', async (req, res) => {
    try {
        await Prapatra1.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Entry deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting entry");
    }
});

// --- Prapatra2 Routes ---

// Get all entries for Prapatra 2
app.get('/api/prapatra2', async (req, res) => {
    try {
        const data = await Prapatra2.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching Prapatra 2 data");
    }
});

// Create new entry for Prapatra 2
app.post('/api/prapatra2', async (req, res) => {
    try {
        const newEntry = new Prapatra2(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding Prapatra 2 entry");
    }
});

// Update entry by ID for Prapatra 2
app.put('/api/prapatra2/:id', async (req, res) => {
    try {
        const updated = await Prapatra2.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating Prapatra 2 entry");
    }
});

// Delete entry by ID for Prapatra 2
app.delete('/api/prapatra2/:id', async (req, res) => {
    try {
        await Prapatra2.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Prapatra 2 Entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting Prapatra 2 entry");
    }
});

// ------------ Prapatra4 Routes ------------ //

// Get all entries for Prapatra 3
app.get('/api/prapatra3', async (req, res) => {
    try {
        const data = await Prapatra3.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching Prapatra 3 data");
    }
});

// Create new entry for Prapatra 3
app.post('/api/prapatra3', async (req, res) => {
    try {
        const newEntry = new Prapatra3(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding Prapatra 3 entry");
    }
});

// Update entry by ID for Prapatra 3
app.put('/api/prapatra3/:id', async (req, res) => {
    try {
        const updated = await Prapatra3.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating Prapatra 3 entry");
    }
});

// Delete entry by ID for Prapatra 3
app.delete('/api/prapatra3/:id', async (req, res) => {
    try {
        await Prapatra3.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Prapatra 3 Entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting Prapatra 3 entry");
    }
});

// ------------ Prapatra4 Routes ------------ //

// Get all entries for Prapatra 4
app.get('/api/prapatra4', async (req, res) => {
    try {
        const data = await Prapatra4.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching Prapatra 4 data");
    }
});

// Create new entry for Prapatra 4
app.post('/api/prapatra4', async (req, res) => {
    try {
        const newEntry = new Prapatra4(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding Prapatra 4 entry");
    }
});

// Update entry by ID for Prapatra 4
app.put('/api/prapatra4/:id', async (req, res) => {
    try {
        const updated = await Prapatra4.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating Prapatra 4 entry");
    }
});

// Delete entry by ID for Prapatra 4
app.delete('/api/prapatra4/:id', async (req, res) => {
    try {
        await Prapatra4.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Prapatra 4 Entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting Prapatra 4 entry");
    }
});

// ------------ Prapatra5 Routes ------------ //

// Get all entries for Prapatra 5
app.get('/api/prapatra5', async (req, res) => {
    try {
        const data = await Prapatra5.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching Prapatra 5 data");
    }
});

// Create new entry for Prapatra 5
app.post('/api/prapatra5', async (req, res) => {
    try {
        const newEntry = new Prapatra5(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding Prapatra 5 entry");
    }
});

// Update entry by ID for Prapatra 5
app.put('/api/prapatra5/:id', async (req, res) => {
    try {
        const updated = await Prapatra5.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating Prapatra 5 entry");
    }
});

// Delete entry by ID for Prapatra 5
app.delete('/api/prapatra5/:id', async (req, res) => {
    try {
        await Prapatra5.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Prapatra 5 Entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting Prapatra 5 entry");
    }
});

// ------------ Prapatra6 Routes ------------ //
// Get all entries for Prapatra 6
app.get('/api/prapatra6', async (req, res) => {
    try {
        const data = await Prapatra6.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching Prapatra 6 data");
    }
});

// Create new entry for Prapatra 6
app.post('/api/prapatra6', async (req, res) => {
    try {
        const newEntry = new Prapatra6(req.body);
        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error adding Prapatra 6 entry");
    }
});

// Update entry by ID for Prapatra 6
app.put('/api/prapatra6/:id', async (req, res) => {
    try {
        const updated = await Prapatra6.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
        res.json(updated);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error updating Prapatra 6 entry");
    }
});

// Delete entry by ID for Prapatra 6
app.delete('/api/prapatra6/:id', async (req, res) => {
    try {
        await Prapatra6.deleteOne({ _id: req.params.id });
        res.status(200).json({ message: "Prapatra 6 Entry deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error deleting Prapatra 6 entry");
    }
});

// ------------ Start Server ------------ //
app.listen(PORT, async () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    await insertDefaultProfile(); // Ensure default profile is inserted once
});
