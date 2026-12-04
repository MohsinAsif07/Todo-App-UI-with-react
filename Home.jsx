import Header from '../../components/Header/Header.jsx'
import TodoForm from '../../components/TodoForm/TodoForm.jsx'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import FilterButtons from '../../components/FilterButtons/FilterButtons.jsx'
import TodoCard from '../../components/TodoCard/TodoCard.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import styles from './Home.module.css'

const dummyTodos = [
  {
    id: 1,
    title: "Complete React Assignment",
    description: "Build Todo App UI using Vite and CSS Modules. No functionality required.",
    priority: "High",
    completed: false,
    date: "Dec 04, 2026"
  },
  {
    id: 2,
    title: "Buy Groceries",
    description: "Milk, Eggs, Bread, Chicken and Vegetables for Iftar.",
    priority: "Medium",
    completed: false,
    date: "Dec 04, 2026"
  },
  {
    id: 3,
    title: "Prepare for Interview",
    description: "Revise Economics and Finance questions for University of Karachi.",
    priority: "High",
    completed: true,
    date: "Dec 03, 2026"
  },
  {
    id: 4,
    title: "Gym Workout",
    description: "Chest and Triceps workout - 45 minutes.",
    priority: "Low",
    completed: false,
    date: "Dec 03, 2026"
  },
  {
    id: 5,
    title: "Call Dastaan Textile",
    description: "Ask about waistcoat exchange and refund.",
    priority: "Medium",
    completed: true,
    date: "Dec 02, 2026"
  },
]

function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <Stats />
      <TodoForm />
      <div className={styles.controls}>
        <SearchBar />
        <FilterButtons />
      </div>
      <div className={styles.todoList}>
        {dummyTodos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  )
}

export default Home
