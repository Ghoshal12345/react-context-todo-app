import { useEffect, useState } from 'react'
import './App.css'
import { Todoprovider } from './contexts/index.js';
import ToDoForm from './components/todoform.jsx';
import TodoItem from './components/todoItem.jsx';

function App() {
  const [todos, setTodos] = useState([]);

  const addToDo = (todo) => {
    // const obj= {
    //   id: Date.now(),
    //   todoName: todoName,
    //   completed: false
    // }
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  }

  const updateToDo = (id, newTodo) => {//here newTodo is an object not todoname
    // first find todo with id and then update that 
    setTodos((prev) => prev.map((prevtodo) => prevtodo.id === id ? newTodo : prevtodo))
  }
  const deleteToDo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));//filter ke andar jo contion true hai vo select hoga 
  }

  const toggleToDo = (id) => {
    setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }
  // ... spread operator : it is used to copy all the properties of an object or array into a new object or array. and jisko change karna chahte ho usmein comma(,) laga ke us property ki value likhdo . baki as it is copy ho jayegi

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("id"));//here todos are array of all todos
    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("id", JSON.stringify(todos));
  }, [todos]);



  return (
    <Todoprovider value={{ todos, addToDo, updateToDo, deleteToDo, toggleToDo }}>
      <div className="bg-[#243c61] min-h-screen py-8 absolute inset-0">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <ToDoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              
              <div key={todo.id} className='w-full '>
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Todoprovider>
  )
}

export default App
