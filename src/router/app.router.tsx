import { Navigate, createBrowserRouter } from "react-router";
import { AdminPage } from "@/modules/admin/pages/AdminPage";
import { AdminMaterialsPage } from "@/modules/admin/pages/AdminMaterialsPage";
import { AdminRecyclersPage } from "@/modules/admin/pages/AdminRecyclersPage";
import { ProductsPage } from "@/modules/products/pages/ProductsPage/ProductsPage";

export const AppRouter = createBrowserRouter([
  {
    path: "/products",
    element: <ProductsPage />,
  },
  {
    path: "/admin",
    element: <AdminPage />,
    children: [
      { index: true,       element: <Navigate to="/admin/materials" replace /> },
      { path: "materials", element: <AdminMaterialsPage /> },
      { path: "products",  element: <Navigate to="/admin/materials" replace /> },
      { path: "recyclers", element: <AdminRecyclersPage /> },
    ],
  },
])