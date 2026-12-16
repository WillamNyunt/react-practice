interface ToDoItemProps {
    text : string
}

function ToDoItem(props: ToDoItemProps) {
    

    return (
        <div>{props.text}</div>
    );
}

export default ToDoItem