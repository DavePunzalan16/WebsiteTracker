import KeywordTracking from "../models/KeywordTracking.js";

// Add a keyword to the track
export const addKeyword = async (req, res) => {
    try{
        const { keyword, url } = req.body

        if(!keyword || !url)
            return res.status(400).json({ success: false, message: "Keyword and URL are required" 
        });

        //Extract domain from URL
        let domain;
        try {
            const urlObj = new URL(url.startsWith("http")? url : `https://${url}`);
            domain = urlObj.hostname.replace;
        } catch {
            return res.status(400).json({ success: false, message: "Invalid URL format" });
        }

        // check if the keyword is already being tracked for this user and domain
        const existing = await KeywordTracking.findOne({ userId: req.user._id, keyword: keyword.toLowerCase().trim(), domain });
        if(existing){
            return res.status(400).json({ success: false, message: "This keyword is already being tracked for the specified domain" });
        }

        // Create new tracking entry
        const tracking = await KeywordTracking.create({
            userId: req.user._id,
            keyword: keyword.toLowerCase().trim(),
            url: url.startsWith("http")? url : `https://${url}`,
            domain,
            status: "checking"
        });

        res.status(201).json({ success: true, message: "Keyword added for tracking", tracking });
        

    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" })
    }
}

// get all tracked keywords for a user
export const getKeywords = async (req, res) => {

}

// get a single keyword with a full history
export const getKeyword = async (req, res) => {

}

// Manually refresh a keyword ranking
export const refreshKeyword = async (req, res) => {

}

// delete a tracked keyword
export const deleteKeyword = async (req, res) => {

}

// Toggle tracking on/off for a keyword
export const toggleTracking = async (req, res) => {

}