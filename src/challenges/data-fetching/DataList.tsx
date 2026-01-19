import './styles.css';
import React from 'react';

interface IProduct {
  title?: string;
  price?: number;
  description?: string;
}

export default function App() {
  const [products, setProducts] = React.useState<IProduct[]>([]);

  React.useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        console.log('data', data);
        setProducts(data.products);
      });
  }, []);

  return (
    <div className="App">
      <h1>Simple Fetch</h1>
      <div>
        {products &&
          products?.length &&
          products.map((product) => {
            return <p>{product.title}</p>;
          })}
      </div>
    </div>
  );
}
