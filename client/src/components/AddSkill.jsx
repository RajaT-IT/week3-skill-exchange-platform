import { useState } from 'react';
import axios from 'axios';

function AddSkill({ fetchSkills }) {
    const [formData, setFormData] = useState({ name: '', skillOffered: '', skillWanted: '', experience: '', availability: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/skills', formData);
        fetchSkills();
        setFormData({ name: '', skillOffered: '', skillWanted: '', experience: '', availability: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="text" name="skillOffered" placeholder="Skill You Offer" value={formData.skillOffered} onChange={handleChange} required />
            <input type="text" name="skillWanted" placeholder="Skill You Want" value={formData.skillWanted} onChange={handleChange} required />
            <input type="text" name="experience" placeholder="Experience Level (e.g. Beginner, Expert)" value={formData.experience} onChange={handleChange} required />
            <input type="text" name="availability" placeholder="Availability (e.g. Weekends, 2 Hours Daily)" value={formData.availability} onChange={handleChange} required />
            <button type="submit">Add Skill Profile</button>
        </form>
    );
}

export default AddSkill;