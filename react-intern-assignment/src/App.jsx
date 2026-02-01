import TodoApp from './components/Todo_Task1/TodoApp';
import UserForm from './components/Forms_task2/UserForm';
import MultiProgressBar from './components/Progress_Task3/MultiProgressBar';
import CountdownTimer from './components/Timer_Task4/CountdownTimer';
import SearchList from './components/Search_Task5/SearchList'; 

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 flex flex-col items-center space-y-16 pb-40">
      
      <header className="text-center space-y-2">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          React Dev Assignment
        </h1>
        <p className="text-gray-500 font-medium italic">5 Tasks</p>
      </header>

      <section id="task-1"><TodoApp /></section>
      <section id="task-2"><UserForm /></section>
      <section id="task-3"><MultiProgressBar /></section>
      <section id="task-4"><CountdownTimer /></section>
      <section id="task-5"><SearchList /></section>
      
      <footer className="text-gray-400 text-sm">
        Built with by React Intern Candidate
      </footer>
    </div>
  )
}

export default App;