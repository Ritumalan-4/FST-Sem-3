import {useState} from "react";
const App = () => {
  const[search,setSearch] = useState("");
  const documents = [
    {
      name:"FSD",
      file:"FSD-Node.pdf",
    },
    {
      name:"React",
      file:"React-Notes.pdf",
    },
    {
      name:"JavaScript",
      file:"JavaScript-Notes.pdf",
    },
  ];
  return
  <input
  type="text"
  placeholder="Search notes"
  value={search}
  onChange={(e)=> setSearch(e.target.value)}
  style={{
    width:"300px",
    padding="12px",
    fontSize:"16px",
    marginBottom:"20px",
  }}
  />
  {
    documents
    .filter((docs)=>
    docs.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((doc)=>
  (
    <div key={doc.file}>
      <h2>{doc.name}</h2>
      <ahref
    </div>
  ))
  }

}