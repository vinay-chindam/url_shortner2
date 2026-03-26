const Url = require("../models/url");
const shortid = require("shortid");

const generateShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    
    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const shortCode = shortid.generate();

    const shortUrl = `http://localhost:4000/${shortCode}`;

    const newUrl = await Url.create({
      originalUrl: url,
      shortCode,
      shortUrl
    });

    return res.status(201).json({
      message: "Short URL created successfully",
      shortUrl: newUrl.shortUrl
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  const url = await Url.findOne({ shortCode });

  if (!url) {
    return res.status(404).send("URL not found");
  }

  url.clicks++;
  await url.save();

  res.redirect(url.originalUrl);
};

module.exports = {generateShortUrl,redirectUrl};