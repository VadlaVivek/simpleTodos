// Write your code here
import './index.css'

const Todoitem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails
  const onDeletetodo = () => {
    deleteTodo(id)
  }

  return (
    <li className="todo-item">
      <p className="title">{title}</p>
      <button type="button" className="btn" onClick={onDeletetodo}>
        Delete
      </button>
    </li>
  )
}

export default Todoitem
