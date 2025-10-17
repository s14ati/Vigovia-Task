import React from "react";
import InfoTable from "./InfoTable";
const ImportantNotes = ({ notes }) => {
  console.log(notes);

  return (
    <InfoTable
      title="Important Notes"
      headers={["Point", "Details"]}
      items={notes}
      dataKeys={["title", "details"]}
    />
  );
};

export default ImportantNotes;