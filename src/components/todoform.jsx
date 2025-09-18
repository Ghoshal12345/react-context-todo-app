import React, { useState } from 'react'
import { useToDo } from '../contexts/todocontext.js';

function ToDoForm() {
    const {addToDo} = useToDo();

    const [todoName, setToDoName]= useState("");//this todo is a name not the object
    const add = (e)=>{
        e.preventDefault();
        if(!todoName) return;
        addToDo({id: Date.now(), todoName: todoName, completed: false });
        setToDoName("");
    }

    //button wali functionality form mein hi likhi hai onSubmit={}
    return (
        <form onSubmit={(e)=>add(e)} className="flex">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                onChange={(e)=> setToDoName(e.target.value)}
                value={todoName}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0 cursor-pointer">
                Add
            </button>
        </form>
    );
}

export default ToDoForm;