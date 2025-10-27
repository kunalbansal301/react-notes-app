import React, { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import NotesList from './components/NotesList';
import Search from './components/Search';
import Header from './components/Header';

const App = () => {
  const [notes, setNotes] = useState(() => {
    // ✅ Load from localStorage when the app first runs
    const savedNotes = localStorage.getItem('react-notes-app-data');
    return savedNotes ? JSON.parse(savedNotes) : [
      {
        id: nanoid(),
        text: "Ths is first note",
        date: "15/4/25"
      },
      {
        id: nanoid(),
        text: "Ths is second note",
        date: "1/4/25"
      },
      {
        id: nanoid(),
        text: "Ths is third note",
        date: "5/4/25"
      },
      {
        id: nanoid(),
        text: "Ths is 4 note",
        date: "5/4/25"
      }
    ];
  });

  const [searchText, setSearchText] = useState('');
  const [darkmode, setdarkMode] = useState(false);

  // ✅ Save to localStorage every time `notes` changes
  useEffect(() => {
    localStorage.setItem('react-notes-app-data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    const date = new Date();
    const newNote = {
      id: nanoid(),
      text: text,
      date: date.toLocaleDateString(),
    };
    const newNotes = [...notes, newNote];
    setNotes(newNotes);
  };

  const deleteNote = (id) => {
    const newNotes = notes.filter((note) => note.id !== id);
    setNotes(newNotes);
  };

  return (
    <div className={`${darkmode && 'dark-mode'}`}>
      <div className="container">
        <Header handleToggle={setdarkMode}></Header>
        <Search handleSearch={setSearchText}></Search>
        <NotesList
          notes={notes.filter((note) =>
            note.text.toLowerCase().includes(searchText.toLowerCase())
          )}
          handleAddNote={addNote}
          handleDelete={deleteNote}
        ></NotesList>
      </div>
    </div>
  );
};

export default App;
