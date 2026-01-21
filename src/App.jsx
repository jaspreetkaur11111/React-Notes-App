import React, { useState } from "react";


const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    setTitle('')
    setDetails('')
  };

  const deleteNote = (idx) => {
     const copyTask = [...task];
     copyTask.splice(idx,1)
     setTask(copyTask)
  }

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}
        <input
          type="text"
          className="px-5 w-full py-2 border-2 font-medium outline-none rounded"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* DETAILED VALA INPUT */}
        <textarea
          className="px-5 w-full h-32 py-2 border-2 font-medium outline-none rounded"
          placeholder="Write Details Here"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className="bg-white active:scale-95 text-black w-full px-5 py-2 font-medium outline-none rounded">
          Add Notes
        </button>
      </form>

      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-52 w-40 pt-9 pb-4 px-4 rounded-2xl text-black bg-cover bg-center bg-black overflow-hidden"
                style={{
                  backgroundImage:
                    "url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)",
                }}
              >
                <div>
                   <h3 className="leading-tight text-xl font-bold">
                  {elem.title}
                </h3>
                <p className="mt-2 leading-tight font-medium text-gray-500">
                  {elem.details}
                </p>
                </div>
                <button onClick={()=>{
                  deleteNote(idx)
                }} className="w-full py-1 cursor-pointer active:scale-95 text-xs rounded font-bold bg-red-500 text-white ">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
