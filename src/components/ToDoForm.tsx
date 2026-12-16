import { useRef } from "react";

interface ToDoFormProps {
    onButtonClick : (value : string) => void
}


function ToDoForm(props: ToDoFormProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    const onButtonClick = () => {
        const value = inputRef.current?.value
        if (!value) return
        props.onButtonClick(value)
        inputRef.current!.value = ''
    }

    
    return (
        <div>
            <input type="text" ref={inputRef} />
            <button type='button' onClick={onButtonClick}>Submit</button>
        </div>
    );
}

export default ToDoForm