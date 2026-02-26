import "./bottle.css";

const Bottle = ({ bottle , handleAddToCart }) => {
  const { img , name , price, seller , stock} = bottle;
  return (
    <div className="center card">
      <img className=" img" src={img} alt="" />
      <div className="cointainer">
        <h3>{name}</h3>
        <h3>Price :{price}</h3>
        <h4>Seller :{seller}</h4>
        <h4>Stoke :{stock}</h4>
        <button onClick={()=>handleAddToCart(bottle)}>Buy Now</button>
      </div>
    </div>
    
  );
};

export default Bottle;
