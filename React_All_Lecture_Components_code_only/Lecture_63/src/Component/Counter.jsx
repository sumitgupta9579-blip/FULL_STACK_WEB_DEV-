import { useState } from "react";

function Counter(props){
    let [value , setValue] = useState(0);

    function increment(){
        setValue(value++);
        console.log(value);
    }
    function decrement(){
        setValue(value--);
        console.log(value);
    }

    return(
        <div>
            <h1>Counter</h1>
            <button onMouseMove={increment}>+</button>
            <p>{value}</p>
            <button onClick={decrement}>-</button>
        </div>
    );
}
export default Counter;