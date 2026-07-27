import React from 'react'
import { useOutletContext } from 'react-router-dom'
function Cart() {
    const { cart, setCart } = useOutletContext();
    const totalPrice = cart.reduce((total, item) => {

        const price = Number(item.prise.replace("$", ""));

        return total + (price * item.quantity);

    }, 0);

    const removeItem = (index) => {
        const updatedCart = cart.filter((item, i) => i !== index);
        setCart(updatedCart);
    }
    const increaseQuantity = (id) => {

        const updatedCart = cart.map((item) =>

            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item

        );

        setCart(updatedCart);
    }
    const decreaseQuantity = (id) => {

        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            .filter((item) => item.quantity > 0);

        setCart(updatedCart);
    }
    return (
        <>
            {
                cart.length === 0 ? (
                    <div className="container text-center mt-5">
                        <h2>Your Cart is Empty 🛒</h2>

                        <p>Add some products to your cart.</p>
                    </div>
                ) : (
                    <>
                        <div className="container mt-5">
                            <h1>My Cart</h1>
                            <h3>Total Items : {cart.length}</h3>
                            <h3>Total Price : ${totalPrice.toFixed(2)}</h3>
                        </div>
                        {
                            cart.map((item, index) => (
                                <div
                                    key={index}
                                    className="card mb-3 p-3"
                                    style={{ maxWidth: "700px" }}
                                >
                                    <div className="row">
                                        <div className="col-4">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="img-fluid"
                                            />
                                        </div>

                                        <div className="col-8">
                                            <h4>{item.title}</h4>

                                            <h5>{item.prise}</h5>
                                            <div className="d-flex align-items-center gap-3 my-2">

                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    className="btn btn-secondary"
                                                >
                                                    -
                                                </button>

                                                <span className="fw-bold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                    className="btn btn-secondary"
                                                >
                                                    +
                                                </button>

                                            </div>

                                            <button
                                                onClick={() => removeItem(index)}
                                                className="btn btn-danger"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                        <div
                            className="card p-4 mt-4"
                            style={{ maxWidth: "700px" }}
                        >

                            <h3>Order Summary</h3>

                            <hr />

                            <h5>Total Items : {cart.length}</h5>

                            <h5>Total Price : ${totalPrice.toFixed(2)}</h5>

                            <button
                                onClick={() => setCart([])}
                                className="btn btn-danger mb-3"
                            >
                                Clear Cart
                            </button>

                        </div>
                    </>
                )
            }
        </>

    )
}

export default Cart