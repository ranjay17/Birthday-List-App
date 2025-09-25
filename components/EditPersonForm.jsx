import React, { useState } from 'react'

const EditPersonForm = ({ setShowEdit, editPerson, onUpdateDetail }) => {
  const [name, setName] = useState(editPerson.name);
  const [age, setAge] = useState(editPerson.age);
  const [image, setImage] = useState(editPerson.image);

  const handleSaveChanges = (event) => {
    event.preventDefault();
    const updatedName = { ...editPerson, name, age: Number(age), image };
    onUpdateDetail(updatedName)
    setShowEdit(false)
  };
  return (
    <div className="container">
      <form className="edit-form" onSubmit={handleSaveChanges}>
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
        <button type="submit" className="submit-btn">
          Save Changes
        </button>
      </form>
      <button className="btn-back" onClick={() => setShowEdit(false)}>
        Back
      </button>
    </div>
  );
};

export default EditPersonForm
