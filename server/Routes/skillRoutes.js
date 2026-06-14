const express = require('express');
const router = express.Router();

// Local RAM Storage temporary array
let temporarySkills = [
    {
        _id: "1",
        name: "Rajat Meshram",
        skillOffered: "React.js & Video Editing",
        skillWanted: "Advanced Node.js",
        experience: "Intermediate",
        availability: "Weekends"
    },
    {
        _id: "2",
        name: "Sumit",
        skillOffered: "Python & SQL",
        skillWanted: "UI/UX Design",
        experience: "Beginner",
        availability: "Evenings"
    }
];

// 1. Add New Skill Profile (POST)
router.post('/', (req, res) => {
    try {
        const newSkill = {
            _id: Math.random().toString(36).substr(2, 9),
            ...req.body,
            createdAt: new Date()
        };
        temporarySkills.push(newSkill);
        res.status(201).json(newSkill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. Get All Skill Profiles (GET)
router.get('/', (req, res) => {
    try {
        res.json(temporarySkills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Delete Skill Profile (DELETE)
router.delete('/:id', (req, res) => {
    try {
        temporarySkills = temporarySkills.filter(skill => skill._id !== req.params.id);
        res.json({ message: 'Skill Profile Deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;