import { createBrowserRouter } from "react-router";
import { ProductsPage } from "@/products/pages/ProductsPage/ProductsPage";


export const AppRouter = createBrowserRouter([
  {
    path: '/products',
    element: <ProductsPage/>
  }
])