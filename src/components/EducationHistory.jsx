import { useState } from "react";

function Education() {
  const [education, setEducation] = useState({
    school: "",
    study: "",
    date: ""
  });

  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    setEducation({
      ...education,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsEditing(false);
  }

  return (
    <div>
      <h2>Educational Experience</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            name="school"
            placeholder="School name"
            value={education.school}
            onChange={handleChange}
            required
          />

          <input
            name="study"
            placeholder="Title of study"
            value={education.study}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={education.date}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p>School: {education.school}</p>
          <p>Study: {education.study}</p>
          <p>Date: {education.date}</p>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default Education;