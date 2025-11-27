const  Log  = require("../models/logs");

async function logAction(organisation_id, user_id, action, meta = {}) {
    try {
        await Log.create({
            organisation_id,
            user_id,
            action,
            meta
        });
    } catch (err) {
        console.error("Logging error:", err.message);
    }
}

module.exports = logAction;
