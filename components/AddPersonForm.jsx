import React, { useState } from 'react'

const AddPersonForm = ({ onAddNew, setShowForm }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [image, setImage] = useState("");

  const handleAddForm = (event) => {
    event.preventDefault();
    const newName = {id: Date.now(), name, age: Number(age), image };
    onAddNew(newName)
    setShowForm(false)

  };
  return (
    <div className="container">
      <form className="add-form" onSubmit={handleAddForm}>
        <input
          className="name-input"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
        <input
          className="age-input"
          name="age"
          type="number"
          required
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter age"
        />
        <input
          className="image-url-input"
          name="image"
          type="text"
          required
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter image URL"
        />
        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
      <button className="btn-back" onClick={() => setShowForm(false)}>
        Back
      </button>
    </div>
  );
};

export default AddPersonForm
