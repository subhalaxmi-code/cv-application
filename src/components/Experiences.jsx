import { useState } from "react";

function Experience() {
  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibilities: "",
    startDate: "",
    endDate: ""
  });

  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    setExperience({
      ...experience,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsEditing(false);
  }

  return (
    <div>
      <h2>Practical Experience</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            name="company"
            placeholder="Company name"
            value={experience.company}
            onChange={handleChange}
            required
          />

          <input
            name="position"
            placeholder="Position title"
            value={experience.position}
            onChange={handleChange}
            required
          />

          <textarea
            name="responsibilities"
            placeholder="Main responsibilities"
            value={experience.responsibilities}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="startDate"
            value={experience.startDate}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="endDate"
            value={experience.endDate}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p>Company: {experience.company}</p>
          <p>Position: {experience.position}</p>
          <p>Responsibilities: {experience.responsibilities}</p>
          <p>Start Date: {experience.startDate}</p>
          <p>End Date: {experience.endDate}</p>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default Experience;