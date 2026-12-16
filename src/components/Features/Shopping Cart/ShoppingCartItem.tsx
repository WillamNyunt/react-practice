import Card from "../../UI/Card";
import "./ShoppingCartItem.scss";

interface ShoppingCartItemProps {
    title: string,
    price: number,
    quantity: number,
    addItem : () => void,
    subtractItem : () => void,
}
function ShoppingCartItem(props : ShoppingCartItemProps) {
    const { title, price, quantity, addItem, subtractItem } = props

    return ( 
       <Card>
         <span className="cart-item__qty">{quantity}×</span>
         <span className="cart-item__title">{title}</span>
         <span className="cart-item__price">${price.toFixed(2)}</span>
         <button type="button" onClick={addItem}>Add</button>
         <button type="button" onClick={subtractItem}>Remove</button>
       </Card>
    );
}

export default ShoppingCartItem