import { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import './bottles.css'

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);

const [cart, setCart] = useState ([]);

const handleAddToCart = (bottle) =>{
console.log('add to cart', bottle)
}

  // console.log(bottles);
  return (
    <div>
      <h3>Bottles : {bottles.length}</h3>
      <div className="grid">
        {
        bottles.map(bottle=> <Bottle
            key={bottle.id} 
            handleAddToCart={handleAddToCart}
            bottle={bottle}></Bottle>)
      }
      </div>
    </div>
  );
};

export default Bottles;
