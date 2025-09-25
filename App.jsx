import React, { useState } from "react";
import List from "./components/List";
import { data } from "./data";
import AddPersonForm from "./components/AddPersonForm";
import EditPersonForm from "./components/EditPersonForm";
const App = () => {
  const [people, setPeople] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const[editPerson, setEditPerson] = useState(null);

  const handleAddNewNames = (newName) => {
    setPeople((people) => {
      return [...people, newName];
    });
  };

  const handleUpdateList = (listAfterRemoving) => {
    setPeople(listAfterRemoving);
  };

  const handleClearNames = () => {
    setPeople([]);
  };

  const handleEditPersonDetail = (id) => {
    const personToEdit = people.find((p)=>p.id === id);
    setShowEdit(true);
    setEditPerson(personToEdit)
  };

  const handleUpdateDetails = (updatedName) =>{
    setPeople((prevPerson)=>prevPerson.map((p)=>p.id === updatedName.id ? updatedName : p))
  }
  return (
    <div className="container">
      {showForm ? (
        <AddPersonForm onAddNew={handleAddNewNames} setShowForm={setShowForm} />
      ) : showEdit ? (
        <EditPersonForm
          setShowEdit={setShowEdit}
          editPerson={editPerson}
          onUpdateDetail={handleUpdateDetails}
        />
      ) : (
        <>
          <button className="btn-add" onClick={() => setShowForm(true)}>
            Add Birthday
          </button>
          <h1 className="birthday-count">{people.length} birthdays today </h1>
          <List
            people={people}
            onUpdateList={handleUpdateList}
            onEditDetail={handleEditPersonDetail}
          />
          {people.length >= 2 && (
            <button className="btn-clear-all" onClick={handleClearNames}>
              Clear All
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default App;
