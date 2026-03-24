import { useEffect } from "react"
import { getProductsAction } from "../actions/get-products.action";


export const ProductsPage = () => {

  useEffect(() => {
    getProductsAction();
  }, [])

  return (
    <div>ProductPage</div>
  )
}
