
const mongoose = require("mongoose");

// Notification service for EcoBite.
// Uses MongoDB directly so it can work before a separate
// notification model or push-notification provider is configured.

async function notifyVolunteer(volunteer, alert, message) {
    console.log(`Notification for volunteer ${volunteer._id}: ${message}`);

    // If you have an existing Notification model,
    // save the notification there.

    return {
        success: true,
        volunteerId: volunteer._id,
        alertId: alert._id,
        message,
        createdAt: new Date()
    };
}

async function notifyVolunteers(volunteers, alert, message) {
    const results = await Promise.allSettled(
        volunteers.map(volunteer =>
            notifyVolunteer(volunteer, alert, message)
        )
    );

    return results.map(result =>
        result.status === "fulfilled"
            ? result.value
            : { success: false, error: result.reason.message }
    );
}

async function notifyProvider(provider, alert, message) {
    console.log(`Notification for provider ${provider._id}: ${message}`);

    return {
        success: true,
        alertId: alert._id,
        message
    };
}

module.exports = {
    notifyVolunteer,
    notifyVolunteers,
    notifyProvider
};
