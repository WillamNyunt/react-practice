import { useReducer, useState } from "react";
import ShoppingCartItem from "./ShoppingCartItem";

interface ShoppingCartProps {
    
}

interface CartItem {
    id: number
    title: string
    price: number
    quantity: number
}

interface State {
    items: CartItem[]
    total: number
}

const calcTotal = (items: CartItem[]) =>
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)

const withTotal = (items: CartItem[]): State => ({ items, total: calcTotal(items) })

const dummyItems: CartItem[] = [
    { id: 1, title: 'Running Shoes', price: 59.99, quantity: 1 },
    { id: 2, title: 'Wireless Headphones', price: 89.5, quantity: 2 },
    { id: 3, title: 'Water Bottle', price: 14.25, quantity: 1 },
    { id: 4, title: 'Backpack', price: 42.0, quantity: 3 },
]

interface Action {
    type : 'increment' | 'decrement' | 'clear'
    itemId: number
}



function cartReducer(state : State, action : Action ) : State {
    const {type, itemId} = action

    switch (type) {
        case 'increment' :
            return withTotal(state.items.map(item => item.id === itemId ?
                {...item, quantity : item.quantity + 1} : item
             ))

        case 'decrement' :
            return withTotal(state.items.map(item => item.id === itemId ?
                {...item, quantity : Math.max(1, item.quantity - 1)} : item
             ))

        case 'clear' : return withTotal([])
    }

}


function ShoppingCart(props: ShoppingCartProps) {
    const [state, dispatch] = useReducer(cartReducer, withTotal(dummyItems))
    
    return (
        <div>
            {state.items.map((item) => 
            <ShoppingCartItem 
            key={item.id} 
            addItem={() => dispatch({type: 'increment', itemId: item.id})} 
            subtractItem={() => dispatch({type: 'decrement', itemId: item.id})} 
            title={item.title}
            price={item.price}
            quantity={item.quantity}
            />)}
            <div>TOTAL : ${state.total.toFixed(2)}</div>
        </div>

    );
}

export default ShoppingCart

// shopping cart will have shopping cart items (list), 