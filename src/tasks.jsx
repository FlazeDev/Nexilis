import './tasks.css';
import { useEffect, useState } from 'react';

function Tasks({onMoveClick, viewMode, onTaskDone}){
    const [catLabel, setCatLabel] = useState('');
    const [buttons, setButtons] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);
    const [totalTasks, setTotalTasks] = useState([]);
    const [header, setHeader] = useState("Tasks");
    const [activeTasks, setActiveTasks] = useState([])
    const [taskLabel, setTaskLabel] = useState('')
    const [moveText, setMoveText] = useState('FULL')
    

    function handleInputChange(event){
        const value = event.target.value;
        const name = event.target.name;
        if (name === 'Category'){
            setCatLabel(value);
        }
        else{
            setTaskLabel(value)
        }
        
    }

    function addCategory(){
        if (catLabel !== ''){
            setButtons((prev) => [...prev, catLabel]);
        }
        setCatLabel('');
    }

    function handleOpenCategory(name){
        setHeader("Tasks > " + name)
        setActiveCategory(name)
        setMoveText("BACK")
    }

    function addTask(){
        if (taskLabel !== ''){
            setTotalTasks((prev) => [...prev, activeCategory + "::" + taskLabel])
        }
        setTaskLabel('')
    }

    function updateActiveTasks(name){
        if (name){
            setActiveTasks(totalTasks.filter((task) => {
                return task.startsWith(name + "::");
            }));
        }
    }

    function removeTask(name){
        const today = new Date().toLocaleDateString("en-CA");
        setTotalTasks((prev) => prev.filter((task) => task !== name));
        onTaskDone(today)
    }

    function handleMoveClick(){
        if (moveText === 'FULL'){
            setMoveText('CLOSE');
            onMoveClick("Tasks")
        }
        else if (moveText === 'CLOSE'){
            setMoveText('FULL');
            onMoveClick("Panel")
        }
        else{
            setMoveText((viewMode === 'Tasks') ? 'CLOSE' : 'FULL');
            setActiveCategory(null)
            setHeader('Tasks')
        }
    }

    useEffect(() => {
        updateActiveTasks(activeCategory)
    }, [activeCategory, totalTasks])


    return(
        <div className='Card'>
            <h1 className='Header'>{header}</h1>
            <button className='Move-Button' onClick={handleMoveClick}>{moveText}</button>
            <hr className='Header-Line'/>
            {activeCategory === null ? 
                (
                    <div className='Tasks'>
                        <input 
                            name='Category'
                            placeholder='Enter Category Name' 
                            className='Category-Input'
                            value={catLabel}
                            onChange={handleInputChange}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter'){
                                    addCategory()
                                }
                            }}
                        />
                        <button className='Add-Button' onClick={addCategory}>ADD</button>
                        <div className='Category-Container'>
                            {buttons.map((catLabel, index) => (
                                <button 
                                    key={index} 
                                    className="Category-Button" 
                                    onClick={() => {
                                        handleOpenCategory(buttons[index])
                                    }}
                                >
                                    {catLabel}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : 
                (
                    
                    <div className='Tasks'>
                        <input
                            placeholder='Enter Task' 
                            className='Category-Input'
                            value={taskLabel}
                            name='Task'
                            onChange={handleInputChange}
                            onKeyDown={
                                (event) => {
                                    if (event.key === "Enter"){
                                        addTask()
                                    }
                                }
                            }
                        />
                        <button className='Add-Button' onClick={addTask}>ADD</button>
                         <div className='Category-Container'>
                            {activeTasks.map((taskLabel, index) => (
                                <button 
                                    key={index} 
                                    className="Category-Button"
                                    onClick={() => {removeTask(taskLabel)}}
                                    name={taskLabel}
                                >
                                    {taskLabel.slice(activeCategory.length + 2)}
                                </button>
                            ))}
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Tasks;