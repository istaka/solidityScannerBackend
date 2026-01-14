const fs = require("fs");
const path = require("path");
const {
  scanContract,
  scanDirectory,
} = require("../services/vulnerabilityScanner.js");

const scanController = {
  scan: async (req, res) => {
    try {
      // Get contract file path from request body or query parameters
      const contractFile = req.files.contractFile;

      let solidityScannerReport = await scanContract(contractFile, false);

      if (!solidityScannerReport) {
        return res.status(400).json({
          success: false,
          message: "Failed to create solidity scanner report",
        });
      }
      return res.status(200).json({
        success: true,
        data: solidityScannerReport,
        message: "Scan completed successfully",
      });
    } catch (error) {
      console.error(`Scan error: ${error.message}`);
      res.status(500).json({
        success: false,
        message: "Scan failed",
        error: error.message,
      });
    }
  },
};

module.exports = scanController;
