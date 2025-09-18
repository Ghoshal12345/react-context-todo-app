import { createContext, useContext } from "react";
// cuz of todo will add by one component and access or delete by another component so all todos should be in global varaible context
// so the properties we are going to share in context is :
// todos array
// add todo function
export const TodoContext= createContext({
    todos: [ 
        {
            id: 1,
            todoName:" todo msg",
            completed: false//basically a checkbox
        },{},{}
    ],
    addToDo : (todoName)=>{},   
    updateToDo: (id,newTodo)=>{},
    deleteToDo: (id)=>{},
    toggleToDo: (id)=>{},
});

export const Todoprovider = TodoContext.Provider;

export const useToDo = () => {
    return useContext(TodoContext);
}

