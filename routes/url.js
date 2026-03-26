const express = require("express");
const router = express.Router();

const {generateShortUrl,redirectUrl}=require('../controllers/urlcontroller')

router.post('/',generateShortUrl)
router.get('/:shortCode',redirectUrl)

module.exports=router;