const mongoose = require('mongoose');

const solidityScannerReportSchema = new mongoose.Schema({
  userId: { type: String, required: false },
  contractName: { type: String, required: true },
  vulnerabilities: { type: Array, required: true },
  solidityVersion: { type: String, required: true },
  totalLines: { type: Number, required: true },
  summary: { type: Object, required: true },
  vulnerabilities: { type: Array, required: true },
  bestPractices: { type: Array, required: true },
  gasOptimizations: { type: Array, required: true },
}, { timestamps: true });

module.exports = mongoose.model('SolidityScannerReport', solidityScannerReportSchema);