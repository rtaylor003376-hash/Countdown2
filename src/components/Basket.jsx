import { useState } from "react";
import "../styles/gen.css";

export const Basket = ({ basket, removeFromBasket }) => {
  console.log("basket ---> ", basket);

  const [showBasket, setShowBasket] = useState(true);

  return (
    <div className="outer-box">
      <h1>Basket</h1>

      <div>
        {showBasket ? (
          <button onClick={() => setShowBasket(!showBasket)}>
            Hide Basket
          </button>
        ) : (
          <button onClick={() => setShowBasket(!showBasket)}>
            Show Basket
          </button>
        )}
      </div>

      {showBasket ? (
        <>
          <h2>Your Items:</h2>

          {basket.length === 0 ? (
            <p>Basket is empty</p>
          ) : (
            basket.map((element, index) => (
              <div key={index}>
                <p>
                  <i>{element.title}</i>, {element.author}, ${element.price}
                </p>
                <button onClick={() => removeFromBasket(index)}>Remove</button>
              </div>
            ))
          )}

          <h2>Total: ${basket.reduce((sum, item) => sum + item.price, 0)}</h2>
        </>
      ) : null}
    </div>
  );
};
