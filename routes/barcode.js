// routes/barcode.js
import express from "express";
import bwipjs from "bwip-js";

const router = express.Router();

router.get("/:code", (req, res) => {
  bwipjs.toBuffer(
    {
      bcid: "code128",         // barcode type
      text: req.params.code,   // patient code
      scale: 3,
      height: 10,
      includetext: true,
    },
    (err, png) => {
      if (err) {
        console.error("Error generating barcode:", err);
        res.status(500).send("Error generating barcode");
      } else {
        res.type("png");
        res.send(png);
      }
    }
  );
});

export default router;
