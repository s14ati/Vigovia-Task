import React from "react";
import { LuBookOpenCheck } from "react-icons/lu";

const NotesForm = ({ notes, setNotes }) => {
  const addNote = () => {
    const newNote = {
      title: "",
      details: "",
    };
    setNotes([...notes, newNote]);
  };

  const removeNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  const handleChange = (index, field, value) => {
    const updatedNotes = [...notes];
    updatedNotes[index][field] = value;
    setNotes(updatedNotes);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-xl font-semibold text-gray-800 flex gap-2 items-center"><LuBookOpenCheck/> Important Notes</h2>
        <button
          type="button"
          onClick={addNote}
          className="bg-[#321E5D] hover:bg-[#680099] text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Add Note
        </button>
      </div>

      {notes.length === 0 && (
        <p className="text-gray-500 text-center py-4">
          No notes added yet.
        </p>
      )}

      <div className="space-y-4">
        {notes.map((note, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 space-y-3 bg-gray-50 shadow-sm"
          >
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Note Title (e.g., Visa Policy)"
                value={note.title}
                onChange={(e) => handleChange(index, "title", e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg p-2  font-medium"
              />
              <button
                type="button"
                onClick={() => removeNote(index)}
                className="text-red-500 hover:text-red-700 font-bold p-2"
                aria-label="Remove Note"
              >
                &times;
              </button>
            </div>
            <textarea
              placeholder="Note details..."
              value={note.details}
              onChange={(e) => handleChange(index, "details", e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 "
              rows="2"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesForm;