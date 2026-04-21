import Catalog from "./components/Catalog"
import Header from "./components/Header"
import { useState, useEffect } from "react"
import Modal from "./components/Modal";

function App() {
  const [productList, setProductList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [product, setProduct] = useState({});
  useEffect(loadProducts, []);

  function loadProducts() {
    fetch('http://83.166.247.162:8080/api/v1/product')
      .then((response) => {
        return response.json();
      })
      .then((products) => {
        setProductList(products);
      })
  }

  function openModal(id) {
    const findProduct = productList.find((product) => product.id == id)
    if(findProduct != null) {
      setProduct(findProduct);
    }

    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <Header />
      <Catalog openModal={openModal} list={productList} />
      {(isModalOpen) ? <Modal product={product} closeModal={closeModal} /> : <></>}
    </>
  )
}

export default App
