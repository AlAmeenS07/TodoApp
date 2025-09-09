import { useEffect, useState } from 'react'
import { toast } from "react-toastify"
import swal from 'sweetalert2'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("");
  const [deadline , setDeadline] = useState("");

  useEffect(()=>{
    let timer = setInterval(() => {
      tasks.forEach((task)=>{
        let now = new Date()
        if(!task.overdue && new Date(task.deadline) < now){
            task.overdue = true;
            toast.error(`${task.text} is overdued`)
        }
      })
      setTasks([...tasks])
    }, 2000);
    return ()=>{
      clearInterval(timer)
    }
  }, [tasks])

  function handleInput(e) {
    setNewTask(e.target.value)
  }

  function handleDeadline(e){
    setDeadline(e.target.value)
  }

  function addTask() {
    if (newTask.trim() == "" || deadline == "") {
      setNewTask("")
      setDeadline("")
      return toast.error("Task or Deadline cannot empty")
    }
    if (tasks.find((val)=> Object.values(val).includes(newTask))) {
      setNewTask("")
      setDeadline("")
      return toast.error("Task Already exist")
    }
    
    let taskAdd = {
      text : newTask,
      deadline : deadline,
      overdue : false
    }

    setTasks(t => [...t, taskAdd])
    setNewTask("")
    setDeadline("")
    toast.success("New Task Added")
  }

  function delTask(index) {
    swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to recover this task!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setTasks(tasks.filter((elem,i)=> i !== index));
        swal.fire("Deleted!", "Your task has been deleted.", "success");
        toast.success("Task deleted successfully")
      }
    });
  }

  function editTask(index){
      let task = tasks[index]
      swal.fire({
        title : "Edit Task",
        html : `<input id="taskName" class="swal2-input" value="${task.text}" placeholder="Task Name" />
                <input id="taskDeadline" class="swal2-input" type="datetime-local" value="${task.deadline}" />`,
        showCancelButton : true,
        confirmButtonText : "save",
        preConfirm : ()=>{
          let newName = document.getElementById('taskName').value.trim();
          let newDeadline = document.getElementById('taskDeadline').value;

          if(newName == "" || newDeadline == ""){
            swal.showValidationMessage("Task or Deadline cannot be empty")
            return false
          }

          return {newName , newDeadline}
        }

      }).then((result)=>{
        if(result.isConfirmed){
          let updatedTasks = [...tasks];
          updatedTasks[index] = {...updatedTasks[index] , text : result.value.newName , deadline : result.value.newDeadline , overdue : false}
          setTasks(updatedTasks)
          toast.success("Task updated Successfully")
        }
      })
  }

  function finishTask(index){
      swal.fire({
      title: "Are you sure?",
      text: "Do you want to mark this task as finished?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, finish it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setTasks(tasks.map((elem,i)=> i == index ? {...elem , completed : true} : elem));
        swal.fire("", "Your task has been Completed.", "success");
        toast.success("Task Completed successfully")
      }
    });
  }

  return (
    <>
      <div className='todo-list'>
        <h1>To-do List</h1>

        <div>
          <input type="text" placeholder='Enter a task' value={newTask}
            onChange={handleInput} />
          <input type="datetime-local" placeholder='Enter deadline' value={deadline}
            onChange={handleDeadline}/>
          <button className='btn btn-warning ms-3 mb-1 mt-2' onClick={addTask}>Add Task</button>
        </div>

        <ol>
          {tasks.map((task, index) => <li key={index} style={{backgroundColor : task.completed ? "lightgreen" : task.overdue ? "rgba(255, 8, 8, 0.57)" : "rgba(213, 238, 245, 0.84)" , color :task.completed ? "black" : task.overdue? "white" : "black" }}> <span className='text'>
              {task.text} <br />
              <small style={{fontSize : "15px" , margin : "0"}}>Deadline : {new Date(task.deadline).toLocaleTimeString()}</small>
          </span>
            <button className='btn btn-sm btn-warning m-2' onClick={() => editTask(index)}>Edit</button>
            <button className='btn btn-sm btn-danger m-2' onClick={() => delTask(index)}>Delete</button>
            <button className='btn btn-sm btn-success m-2' onClick={() => finishTask(index)}>Finish</button>
          </li>)}
        </ol>
      </div>

    </>
  )
}

export default App
