import React from 'react'
import Person from './Person'

const List = ({ people, onUpdateList, onEditDetail }) => {
  const handleChangeNames = (newList) => {
    onUpdateList(newList);
  };

  const handleEditPerson = (id) => {
    onEditDetail(id)
  };
  return (
    <div>
      {people.map((person) => (
        <Person
          person={person}
          key={person.id}
          onRemovePerson={handleChangeNames}
          onEdit={handleEditPerson}
        />
      ))}
    </div>
  );
};

export default List
