import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import AddSkill from './components/AddSkill';
import SkillList from './components/SkillList';
import './App.css';

function App() {
    const [skills, setSkills] = useState([]);

    const fetchSkills = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/skills');
            setSkills(response.data);
        } catch (error) {
            console.error("Error fetching skills:", error);
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    const deleteSkill = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/skills/${id}`);
            fetchSkills();
        } catch (error) {
            console.error("Error deleting skill:", error);
        }
    };

    return (
        <div className="container">
            <Navbar />
            <AddSkill fetchSkills={fetchSkills} />
            <SkillList skills={skills} deleteSkill={deleteSkill} />
        </div>
    );
}

export default App;