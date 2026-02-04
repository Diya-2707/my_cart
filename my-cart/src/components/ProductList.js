import React from "react";
import Product from "./components/Product";

export default function ProductList(props) {
  return (
    <div>
      {props.productList.length > 0 ?
        props.productList.map((product, i) => (
        <Product
          key={i}
          product={product}
          index={i}
          incrementQuantity={props.incrementQuantity}
          decrementQuantity={props.decrementQuantity}
          removeItem={props.removeItem}
        />
      ))
      : <h1>no product exists</h1>
    }
    </div>
  );
}

