import { useState, useEffect } from 'react'
import './index.css'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Navbar from '../Components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    if (todoString) {
      setTodos(JSON.parse(todoString));
    }
  }, []);

  // Save todos to localStorage whenever they change (but skip first render)
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  const toggleFinished = () => {
    setShowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let t = todos.find((i) => i.id === id);
    setTodo(t.todo);
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleAdd = () => {
    if (todo.trim().length > 0) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo("");
    }
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => item.id === id);
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
  };




  return (
    <>
      <Navbar />
      <div className="md:container w-auto md:mx-auto md:w-[40%] my-5 rounded-xl p-5 bg-violet-100 h-auto min-h-[80vh]">

        <h1 className='font-bold text-center text-2xl'>iTask - Manage you Todos at one place</h1>

        <hr className='h-[2px] mt-5 bg-violet-900 opacity-50' />

        <div className="addTodo my-5 ">
          <h2 className='text-lg font-bold my-3'>Add a Todo</h2>
          <div className='flex justify-center gap-3'>
            <input onChange={handleChange} value={todo} placeholder='Tell me!' className='bg-white w-[80%] rounded-xl px-5 py-1 border-2 border-[#4d179a]' type="text" />
            <button onClick={handleAdd} disabled={todo.length <= 2} className='bg-violet-800 hover:bg-violet-950 p-4 py-1 disabled:bg-gray-600 rounded-md text-white mx-4 cursor-pointer'>Save</button>
          </div>
        </div>

        <input onClick={toggleFinished} type="checkbox" className='mb-2' checked={showFinished} /> Show Finished

        <hr className='h-[1px] mt-2 bg-violet-900 opacity-20' />

        <h2 className='text-lg font-bold text-center my-3'>Your To-dos</h2>

        <div className="todos">

          {todos.length === 0 && <div className='m-5'>No To-dos to display</div>}

          {todos.map(item => {


            return (showFinished || !item.isCompleted) && <div key={item.id} className=" flex flex-col todo w-full md:w-full justify-between my-1 items-center md:gap-1 mx-auto">
              <div className='flex w-full md:w-full justify-between my-3 items-center md:gap-5 mx-auto'>
                <div className='flex gap-1 md:gap-4 md:items-center'>
                  <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} className='mr-1' />

                  <div className={item.isCompleted ? "line-through w-full md:w-auto break-words whitespace-normal my-1" : "md:w-auto w-full break-words whitespace-normal my-1"}>{item.todo}</div>
                </div>

                <div className="buttons flex h-full mr-[3px]">
                  <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-[7px] md:p-1.5 py-1 rounded-md text-white mx-1 cursor-pointer'><FaEdit /></button>
                  <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-[7px] md:p-1.5 py-1 rounded-md text-white mx-1 cursor-pointer'><MdDelete /></button>
                </div>
              </div>
              <div className='h-[1px] mx-auto align-top text-center mt-2 bg-violet-900 opacity-10 w-1/2'></div>

            </div>

          })}

        </div>



      </div>
    </>
  )

}

export default App
