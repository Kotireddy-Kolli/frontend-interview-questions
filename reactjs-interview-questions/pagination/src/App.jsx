import { useState, useEffect } from 'react';
import './App.css'

function App() {

  const [productsData, setProductsData] = useState({ products: [], total: 0, limit: 0 });
  const [page, setPage] = useState(1);
  const ITEMS_PAGE = 10;
  const NO_OF_PAGES = Math.ceil(productsData.total / ITEMS_PAGE);

  const fetchProducts = async () => {
    const productData = await fetch(`https://dummyjson.com/products?limit=10&skip=${(page - 1) * ITEMS_PAGE}`)
      .then(res => res.json());

    console.log(productData)
    setProductsData(productData);
  }

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handleClick = () => {

  }
  // if(productsData.products.length === 0) return (<div>No Products...</div>);
  return (<>
    <div className="product-list__container">
      {
        productsData.products.map((product) => {
          return (<div className='product-list__item' key={product.id}>
            <img src={product.images[0]} alt={product.description} />
            <div className="product-list__item-text">{product.title}</div>
          </div>)
        })
      }
    </div>
    <div>
      {page !== 1 && <button onClick={() => setPage(page - 1)}>Prev</button>}
      {
        [...Array(Math.ceil(productsData.total / ITEMS_PAGE))].map((_, index) => {
          return <button onClick={() => setPage(index + 1)} key={index} className={page === index + 1 ? 'active' : ''}>{index + 1}</button>
        })
      }
      {page < NO_OF_PAGES && <button onClick={() => setPage(page + 1)}>Next</button>}
    </div>
  </>
  )
}

export default App
