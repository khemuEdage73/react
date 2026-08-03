import {useState, useCallback} from 'react'
import TodoItem from './TodoItem';

const Todos = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("")


    const onAdd = () =>{
        if(!input.trim()) return;

        const newTodo = {
            id : Date.now(),
            text: input
        }

        setTodos((prev) => [...prev, newTodo])
        setInput("");
    }


    const onDelete = useCallback((id) =>{
        setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== id))
    },[])
  return (
    <div>
        <h3>Todo List</h3>
      <input type="text"
      value={input}
      onChange={(e)=>setInput(e.target.value)}
      placeholder='Enter todo'
      />

      <button onClick={onAdd}>Add Todo</button>

      <ul>
        {todos.map((todo) =>(
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete}/>
        ))}
      </ul>
    </div>
  )
}

export default Todos
