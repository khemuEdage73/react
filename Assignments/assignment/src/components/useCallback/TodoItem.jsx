import React from 'react'

const TodoItem = React.memo(({todo, onDelete}) => {
    console.log("rendering todo", todo);
  return (
    
        <li>{todo.text}
            <button onClick={()=>onDelete(todo.id)}>Delete</button>
        </li>
  
  ) 
})

export default TodoItem
