const mongoose = require('mongoose');

// MongoDB AuditLog schema for security and compliance tracking
const auditLogSchema = new mongoose.Schema({
    action: { type: String, required: true },
    actor: { type: String, required: true },
    target: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    details: { type: Object },
});

const AuditLog = mongoose.model('AuditLog', auditLogSchema);
module.exports = AuditLog;
