import React from 'react';

function SkillCard({ skill, deleteSkill }) {
    return (
        <div className="card">
            <h3>{skill.name}</h3>
            <p><strong>Offers:</strong> {skill.skillOffered}</p>
            <p><strong>Wants:</strong> {skill.skillWanted}</p>
            <p><strong>Experience:</strong> {skill.experience}</p>
            <p><strong>Availability:</strong> {skill.availability}</p>
            <button onClick={() => deleteSkill(skill._id)}>Delete Profile</button>
        </div>
    );
}

export default SkillCard;