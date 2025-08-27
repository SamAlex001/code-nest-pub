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

app.get("/try", async (req, res) => {
    try {
        console.log("GET Dummy")
    } catch (error) {
        console.log("Error: ", error)
    }
})

app.post("/execution", async (req, res) => {
    const { source_code, language_id, stdin } = req.body;

    try {
        const response = await axios.post(
            `${API_URL}/submissions?`,
            {
                source_code, language_id, stdin
            },
            {
                headers: {
                    "Content-Type": "application/json",
                },
                params: { base64_encoded: "false", wait: "true" },
            }
        );

        res.json(response.data); // POST response output {ONLY 1 RESPONSE TO BE SENT AT A TIME}
        // res.json({ token: response.data.token }); // taking the token from the POST response
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "Something went wrong in POST" });
    }
});

app.get("/execution/:token", async (req, res) => {
    try {
        const { token } = req.params;
        const response =
            await axios.get(`${API_URL}/submissions/${token}?`,
                { params: { base64_encoded: "false", fields: "stdout,stderr,status_id,language_id" } });
        res.json(response.data);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: "GET request failed" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});