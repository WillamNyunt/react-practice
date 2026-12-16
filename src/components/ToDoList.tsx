import { useState, useRef } from "react";
import ToDoItem  from './ToDoItem';
import ToDoForm from "./ToDoForm";

const toDoItems : string[] = [
    'Wash cars',
    'Clean kitchen',
    'Code stuff',
]



function ToDoList() {
    const [items, setItems] = useState<string[]>(toDoItems)


    const onButtonClick = (value : string) => {
        if (!value) return
        if (!items.includes(value)) 
        setItems([...items, value])
    }

    return (
        <>
        <ToDoForm onButtonClick={onButtonClick(value)}   />
        <div>
            { items.map((item, i) => <ToDoItem key={i} text={item} />)}
        </div>
        </>
    );
}

export default ToDoList