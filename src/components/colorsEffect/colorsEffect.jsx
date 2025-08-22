import { useState, useEffect } from 'react';
import '../colorsEffect/colorsEffect.css';
import { colorsArray } from '../../data/colors';

const ColorsChange = () => {
    const [color, setColor] = useState('');
    const [randomColor, setRandomColor] = useState('#d9e4e8ff');
    // console.log("esto da random", randomColor);
    // console.log("esto da color",color);
    
    const [counter, setCounter] = useState(0);


    useEffect(() => {
        setRandomColor(colorsArray[Math.floor(Math.random() * colorsArray.length)])
        setColor(randomColor);
    }, [counter]);

    const handleCounterChange = () => {
        setCounter(counter+1);
    };

    return (
        <div className="colors-effect" style={{ backgroundColor: color }} >
            <h1>Change the color</h1>
            <p>You clicked {counter} times</p>
            <button onClick={handleCounterChange}>Change Color</button>
        </div>
    )
}   

export default ColorsChange;