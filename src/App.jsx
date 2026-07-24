import classes from './App.module.css';
import {useRef, useState, useEffect} from 'react';
function App(){
  const [tasks, setTasks] = useState(()=>{
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    return savedTasks || [];
  });
  const [newTask, setNewTask] = useState({name:'', date:'', isCompleted:false});
  const taskDate = useRef(null);
  useEffect(()=>{
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])
  function addTask(){
    const date = taskDate.current.value;
    if(newTask.name.trim() !== ''){
      setTasks([...tasks, {...newTask, date:date}]);
      setNewTask({...newTask, name:''})
    } else{
      alert('Task Cannot be empty');
    }
  }
  function handleInputChange(e){
      setNewTask({
        name:e.target.value,
        date:"",
        isCompleted:false
      });
    }
  function handleKeyPress(e){
    if(e.key === 'Enter'){
      addTask();
    }
  }

  function deleteTask(index){
    setTasks(tasks.filter((task, taskIndex)=> taskIndex !== index));
  }
  function checkTask(index){
    setTasks(tasks.map((task, taskIndex)=> taskIndex === index ? {...task, isCompleted:!task.isCompleted} : task))
  }
  function editTask(index){
    const newName = prompt('Enter The new Name:');
    if(newName.trim() !== ''){
      setTasks(tasks.map((task, taskIndex)=> taskIndex === index ? {...task, name:newName} : task));
    }
  }
  return(
    <div className={classes.container}>
      <h1 className={classes.title}>Todo-List</h1>
      <div className={classes.taskContainer}>
        <input placeholder="task name" 
        type="text" 
        className={classes.taskInput} 
        value={newTask.name}
        onChange={handleInputChange}
        onKeyUp={handleKeyPress}
        />
        <input type="date" 
        className={classes.dateInput}
        ref={taskDate}
        />
        <button className={classes.addBtn} onClick={addTask}>Add</button>
      </div>
      <div className={classes.tasksContainer}>
        {
          tasks.map((task, index)=>{
            return(
              <div key={index} className={classes.task}> 
              <p onClick={()=>{checkTask(index)}} className={`${classes.taskName} ${task.isCompleted ? `${classes.checked}` : ''}`} >{task.name}</p>
              <p className={classes.taskDate}>{task.date}</p>
              <div className={classes.taskOptions}>
                <button className={classes.deleteBtn}
                onClick={()=>{deleteTask(index)}}
                ><span className="material-symbols-outlined">
                  delete</span></button>
                <button className={classes.editBtn} onClick={()=>{editTask(index)}}>
                  <span className="material-symbols-outlined">edit</span>
                  </button>
              </div>
            </div>
            )
          })
        }
      </div>
    </div>
  )
}
export default App;