import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(title, detail);

    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);
    // console.log(copyTask);

    setTitle("");
    setDetail("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex text-white bg-linear-to-br from-gray-900 via-black to-gray-800">
      {/* left side form */}

      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex p-10 lg:w-1/2 items-start flex-col gap-6"
      >
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-orange-300 to-red-500 drop-shadow-lg">
          Add Notes
        </h1>

        {/* first input for heading */}
        <input
          type="text"
          placeholder="Enter Note heading"
          className="text-2xl font-medium w-full border border-gray-600 focus:border-indigo-400 outline-none p-5 rounded-xl bg-gray-800/40 text-white transition-all duration-200"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        {/* second input for details */}
        <textarea
          type="text"
          className="text-2xl w-full font-medium outline-none p-5 h-40 border border-gray-600 focus:border-indigo-400 rounded-xl bg-gray-800/40 text-white transition-all duration-200"
          placeholder="Write details"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        />

        {/* add button */}

        <button className="text-2xl w-full cursor-pointer active:scale-95 outline-none font-bold text-white bg-linear-to-r from-red-600 to-indigo-500 p-3 rounded-xl shadow-lg hover:shadow-pink-500/30 transition-all duration-200">
          Save
        </button>
      </form>

      {/* right side notes display */}

      <div className="lg:w-1/2 lg:border-l border-gray-700 p-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-400 to-indigo-400">
          Recent Notes
        </h1>
        <div className="flex flex-wrap gap-6 mt-6 h-[85%] scrollbar-hide overflow-auto">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-start relative h-56 w-48 px-5 py-6 text-gray-900 rounded-2xl shadow-lg bg-[url('https://static.vecteezy.com/system/resources/previews/010/793/873/non_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] bg-cover bg-center hover:scale-105 transition-transform duration-200"
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold text-gray-800">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight font-medium text-gray-700 ">
                    {elem.detail}
                  </p>
                </div>

                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="w-full bg-linear-to-r from-red-500 to-pink-600 py-1 mt-2 text-sm cursor-pointer active:scale-95 text-white font-semibold rounded-lg shadow-md hover:shadow-red-400/40 transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
