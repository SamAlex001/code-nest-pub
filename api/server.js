import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());


const PORT = process.env.PORT;
const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;
const API_HOST = process.env.API_HOST;

const options = {
    method: 'GET',
    url: `${API_URL}`,
    headers: {
        'x-rapidapi-key': `${API_KEY}`,
        'x-rapidapi-host': `${API_HOST}`
    }
};

app.get("/try", async(req, res) => {
    try {
        console.log("GET Dummy")
    } catch (error) {
        console.log("Error: ", error)
    }
})

app.post("/post", async (req, res) => {
    const { source_code, language_id, stdin } = req.body;

    try {
        const response = await axios.post(
            `${API_URL}/submissions`,
            {
                source_code, language_id, stdin
            },
            {
                headers: {
                    // "x-rapidapi-key": process.env.API_KEY,
                    // "x-rapidapi-host": process.env.API_HOST,
                    "Content-Type": "application/json",
                },
                params: { base64_encoded: "false", wait: "true" },
            }
        );

        res.json(response.data)
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "Something went wrong" });
    }
})

// try {
//     const response = await axios.request(options);
//     console.log(response.data);
// } catch (error) {
//     console.error(error);
// }

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});