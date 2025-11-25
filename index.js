import express from "express"; 
import bodyParser from "body-parser";
import axios from "axios";

const app = express(); 
const PORT = process.env.PORT || 3000;

app.use(express.static("public")); 
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// TO GET THE JOKE AND RIZZ PAGES 
app.get("/rizz", async (req, res) => {
    try {
        const response = await axios.get('https://rizzapi.vercel.app/random');
        const result = response.data.text; 
        res.render("rizz.ejs", { rizz : result });

    } catch (error) { 
        console.error("Failed to make request: ", error.message); 
        res.render("rizz.ejs", { error : error.message }); 
    } 
});

// TO GET FRESH NEW JOKES WHEN PAGE LOADS FOR THE FIRST TIME
app.get("/", async (req, res) => { 
    try { 
        const response = await axios.get('https://v2.jokeapi.dev/joke/Any'); 
        const result = response.data.joke; 
        const setup = response.data.setup || null; 
        const punchline = response.data.delivery || null; 

        res.render("index.ejs", { 
            joke : result, 
            setup : setup, 
            delivery : punchline,
            type: "",
            deliveryMethod: "" 
        }); 
            
    } catch (error) { 
        console.error("Failed to make request: ", error.message); 
        res.render("index.ejs", { error : error.message }); 
    } 
});

// THE POST ROUTES TO GET NEW JOKES WITTH FORM
app.post("/submit", async (req, res) => {
    const type = req.body.type || "";              // define outside try/catch
    const deliveryMethod = req.body.delivery || ""; 

    try {
        // If user selected nothing at all
        if (!type && !deliveryMethod) {
            return res.render("index.ejs", {
                error: "Please select at least a joke type or a delivery method.",
                joke: null,
                setup: null,
                delivery: null,
                type,
                deliveryMethod
            });
        }

        // Build API URL dynamically
        let apiURL = `https://v2.jokeapi.dev/joke/${type || "Any"}`;

        // Add delivery filter ONLY if user selected one
        if (deliveryMethod !== "") {
            apiURL += `?type=${deliveryMethod}`;
        }

        const response = await axios.get(apiURL);

        res.render("index.ejs", {
            joke: response.data.joke || null,
            setup: response.data.setup || null,
            delivery: response.data.delivery || null,
            type,
            deliveryMethod
        });

    } catch (error) {
        console.error("Request failed:", error.message);
        return res.render("index.ejs", {
            error: "Something went wrong. Try again.",
            joke: null,
            setup: null,
            delivery: null,
            type,
            deliveryMethod
        });
    }
}); 
    
    
//STARTING SERVER
app.listen(PORT, () => { 
    console.log(`Server listening on port ${PORT}`); 
});