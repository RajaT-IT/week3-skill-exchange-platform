import React from 'react';
import SkillCard from './SkillCard';

function SkillList({ skills, deleteSkill }) {
    return (
        <div className="list-container">
            {skills && skills.map((skill) => (
                <SkillCard key={skill._id} skill={skill} deleteSkill={deleteSkill} />
            ))}
        </div>
    );
}

export default SkillList;