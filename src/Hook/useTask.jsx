import { useEffect, useState } from "react";

function useTask() {
    const [task,setTasks] = useState ("");

        useEffect( ()=>{ 
            localStorage.setItem("tasks",JSON.stringify)
        }, [taks]);


       const addTask = (task)=>{
            const newTask = {
                id : +new Date (),
                description: task.trim(),
                status: "0"
            }
            setTasks((prevTasks) => [...prevTaksks,newTaks] );
       };
       const deleteTask = ()=>{};
       const updateTask = ()=>{};


    return {tasks, addTask}; 
}

export default useTask;