import './tasks.css';
import { useEffect, useState } from 'react';

function Tasks(){
    const [catLabel, setCatLabel] = useState('');
    const [buttons, setButtons] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);
    const [totalTasks, setTotalTasks] = useState([]);
    const [header, setHeader] = useState("Tasks");
    const [activeTasks, setActiveTasks] = useState([])
    const [taskLabel, setTaskLabel] = useState('')
    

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
        setHeader("Tasks > "+name)
        setActiveCategory(name)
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

    useEffect(() => {
        updateActiveTasks(activeCategory)
    }, [activeCategory, totalTasks])

    return(
        <div className='Card'>
            <h1 className='Header'>{header}</h1>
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
                        />
                        <button className='Add-Button' onClick={addTask}>ADD</button>
                         <div className='Category-Container'>
                            {activeTasks.map((taskLabel, index) => (
                                <button 
                                    key={index} 
                                    className="Category-Button"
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