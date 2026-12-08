
const { GoogleGenAI } = require("@google/genai");

const {
    notifyVolunteer,
    notifyVolunteers,
    notifyProvider
} = require("./notificationService");

// Import your existing models here.
// Change these paths/names to match your actual project.
const Volunteer = require("../models/Volunteer");
const Surplus = require("../models/Surplus");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const MAX_DISTANCE_KM = 10;
const BATCH_SIZE = 5;

// Calculate distance between two coordinates.
function calculateDistance(lat1, lon1, lat2, lon2) {
    const toRad = value => value * Math.PI / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return 6371 * 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );
}

// Find suitable volunteers.
async function findEligibleVolunteers(alert) {
    const volunteers = await Volunteer.find({
        isVerified: true,
        isAvailable: true
    });

    const eligible = [];

    for (const volunteer of volunteers) {
        // Adapt these coordinate fields to your Volunteer model.
        const lat = volunteer.location?.latitude;
        const lon = volunteer.location?.longitude;

        if (lat == null || lon == null) continue;

        const distance = calculateDistance(
            alert.location.latitude,
            alert.location.longitude,
            lat,
            lon
        );

        if (distance <= MAX_DISTANCE_KM) {
            eligible.push({
                volunteer,
                distance
            });
        }
    }

    return eligible.sort(
        (a, b) => a.distance - b.distance
    );
}

// Use Gemini to help rank candidates.
async function rankVolunteers(alert, candidates) {
    if (!candidates.length) return [];

    const candidateData = candidates.map((item, index) => ({
        id: String(item.volunteer._id),
        distanceKm: Number(item.distance.toFixed(2)),
        available: true,
        priority: index + 1
    }));

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
You are the volunteer matching assistant for EcoBite.

Rank these volunteers for a food rescue pickup.

Pickup details:
Food: ${alert.foodName}
Quantity: ${alert.quantity}
Candidates:
${JSON.stringify(candidateData)}

Return ONLY valid JSON:
{
  "rankedVolunteerIds": ["id1", "id2"]
}

Only use IDs provided in the candidate list.
Prioritize proximity and availability.
`
        });

        const text = response.text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const parsed = JSON.parse(text);

        const allowedIds = new Set(
            candidateData.map(item => item.id)
        );

        const rankedIds = parsed.rankedVolunteerIds
            .filter(id => allowedIds.has(id));

        // Keep every eligible volunteer, even if AI omits one.
        const remaining = candidateData
            .map(item => item.id)
            .filter(id => !rankedIds.includes(id));

        return [...rankedIds, ...remaining];

    } catch (error) {
        console.error("AI ranking failed:", error.message);

        // Safe fallback: nearest volunteer first.
        return candidateData.map(item => item.id);
    }
}

// Main agent workflow.
async function processAlert(alertId) {
    const alert = await Surplus.findById(alertId);

    if (!alert || alert.status !== "available") {
        return {
            success: false,
            message: "Alert is unavailable."
        };
    }

    if (!alert.location?.latitude ||
        !alert.location?.longitude) {
        return {
            success: false,
            message: "Alert location is missing."
        };
    }

    const candidates = await findEligibleVolunteers(alert);

    if (!candidates.length) {
        await notifyProvider(
            { _id: alert.providerId },
            alert,
            "No eligible volunteers are currently available."
        );

        return {
            success: false,
            message: "No eligible volunteers found."
        };
    }

    const rankedIds = await rankVolunteers(alert, candidates);

    const firstBatch = rankedIds.slice(0, BATCH_SIZE);

    const selectedVolunteers = candidates
        .filter(item =>
            firstBatch.includes(String(item.volunteer._id))
        )
        .map(item => item.volunteer);

    await notifyVolunteers(
        selectedVolunteers,
        alert,
        `New food rescue opportunity: ${alert.foodName}. Please check the pickup details.`
    );

    return {
        success: true,
        message: "Volunteer notifications sent.",
        volunteersNotified: selectedVolunteers.length
    };
}

// Atomically assign the alert to the first valid volunteer.
async function acceptAlert(alertId, volunteerId) {
    const volunteer = await Volunteer.findOne({
        _id: volunteerId,
        isVerified: true,
        isAvailable: true
    });

    if (!volunteer) {
        throw new Error("Volunteer is not eligible.");
    }

    const alert = await Surplus.findOneAndUpdate(
        {
            _id: alertId,
            status: "available"
        },
        {
            $set: {
                status: "assigned",
                assignedVolunteer: volunteerId,
                assignedAt: new Date()
            }
        },
        { new: true }
    );

    if (!alert) {
        throw new Error(
            "This alert has already been claimed or is unavailable."
        );
    }

    // Notify remaining volunteers.
    const otherVolunteers = await Volunteer.find({
        isVerified: true,
        isAvailable: true,
        _id: { $ne: volunteerId }
    });

    await notifyVolunteers(
        otherVolunteers,
        alert,
        "This food rescue opportunity has already been claimed."
    );

    return {
        success: true,
        message: "Volunteer successfully assigned.",
        alert
    };
}

module.exports = {
    processAlert,
    findEligibleVolunteers,
    rankVolunteers,
    acceptAlert
};
