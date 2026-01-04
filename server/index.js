const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Initialize Gemini API
// Note: User must provide API key in .env or we assume it's available in environment
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "YOUR_API_KEY");
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Endpoint to get initial India Data
app.get('/api/initial-data', (req, res) => {
    const dataPath = path.join(__dirname, 'india_data.json');
    // If file doesn't exist, run the generator first?
    if (!fs.existsSync(dataPath)) {
        // Run generator
        const pythonProcess = spawn('python', ['python/india_gen.py'], { cwd: __dirname });
        pythonProcess.on('close', (code) => {
            if (fs.existsSync(dataPath)) {
                res.json(JSON.parse(fs.readFileSync(dataPath, 'utf8')));
            } else {
                res.status(500).json({ error: "Failed to generate data" });
            }
        });
    } else {
        const data = fs.readFileSync(dataPath, 'utf8');
        res.json(JSON.parse(data));
    }
});

// Endpoint to run simulation
app.post('/api/simulate', (req, res) => {
    const { capf, phases } = req.body;

    // Default values
    const capfVal = capf || 1000;
    const phasesVal = phases || 1;

    console.log(`Running simulation with CAPF: ${capfVal}, Phases: ${phasesVal}`);

    const pythonProcess = spawn('python', ['python/simulation_engine.py', '--capf', String(capfVal), '--phases', String(phasesVal)], { cwd: __dirname });

    let dataString = '';
    let errorString = '';

    pythonProcess.stdout.on('data', (data) => {
        dataString += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        errorString += data.toString();
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', (code) => {
        if (code !== 0) {
            return res.status(500).json({ error: "Simulation failed", details: errorString });
        }
        try {
            // Parse the JSON output from Python
            const jsonOutput = JSON.parse(dataString);
            res.json(jsonOutput);
        } catch (e) {
            console.error("Failed to parse Python output:", dataString);
            res.status(500).json({ error: "Failed to parse simulation output", raw: dataString });
        }
    });
});

// AI Assistant Endpoint
app.post('/api/ask-ai', async (req, res) => {
    const { prompt, context } = req.body;

    try {
        const fullPrompt = `Context: You are an expert analyst for the Election Commission of India. 
        User Question: ${prompt}
        Simulation Data Context: ${JSON.stringify(context)}
        
        Answer concisley and professionally.`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();
        res.json({ answer: text });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ error: "AI generation failed" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
