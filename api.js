export default function handler(req, res) {
    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: "No URL provided" });
    }

    // simple demo logic
    if (url.includes("phish") || url.includes("fake")) {
        res.json({ result: "Suspicious ⚠️" });
    } else {
        res.json({ result: "Safe ✅" });
    }
}