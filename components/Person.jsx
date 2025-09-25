import React from 'react'

const Person = ({ person, onRemovePerson, onEdit }) => {
  const handleRemovePerson = () => {
    onRemovePerson((prevList) => prevList.filter((p) => p.id != person.id));
  };
  const handleEdit = (id) => {
    onEdit(id)
  };
  return (
    <div className="person">
      <img className="person-image" src={person.image} alt="image" />
      <div className="persondetail">
        <h4 className="person-name">{person.name}</h4>
        <p className="person-age">{person.age} years</p>
      </div>
      <button className="btn btn-remove" onClick={handleRemovePerson}>
        Remove
      </button>
      <button className="btn btn-edit" onClick={() => handleEdit(person.id)}>
        Edit
      </button>
    </div>
  );
};

export default Person
