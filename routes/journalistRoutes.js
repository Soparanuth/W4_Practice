// routes/journalistRoutes.js

const express = require("express");
const router = express.Router();
const journalistController = require("../controllers/journalistController");

router.get("/", journalistController.getAllJournalists);
router.get("/:id", journalistController.getJournalistById);
router.post("/", journalistController.createJournalist);
router.put("/:id", journalistController.updateJournalist);
router.delete("/:id", journalistController.deleteJournalist);
router.get("/:id/articles", journalistController.getArticlesByJournalist);

module.exports = router;