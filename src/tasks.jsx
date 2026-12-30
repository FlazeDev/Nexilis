import './tasks.css';
import { useEffect, useState } from 'react';

function Tasks(){
    const [label, setLabel] = useState('')
    const [buttons, setButtons] = useState([])

    function handleInputChange(event){
        const value = event.target.value;
        setLabel(value)
    }

    function addCategory(){
        setButtons((prev) => [...prev, label]);
        setLabel('')
    }

    return(
        <div className='Card'>
            <h1 className='Header'>Tasks</h1>
            <hr className='Header-Line'/>
            <div className='Tasks'>
                <input 
                    placeholder='Enter Category Name' 
                    className='Category-Input'
                    value={label}
                    onChange={handleInputChange}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter'){
                            addCategory()
                        }
                    }}
                />
                <button className='Add-Button' onClick={addCategory}>ADD</button>
                <div className='Category-Container'>
                    {buttons.map((label, index) => (
                        <button key={index} className="Category-Button">
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Tasks;