

import { useSearchParams } from "react-router";
import { useGetProductsFiltered } from "../hooks/useGetProductsFiltered";


export const ProductEdit = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const productId = searchParams.get("edit");
  const isOpen = Boolean(productId);
  const closeDrawer = () => setSearchParams({});


  const { data: products, isLoading} = useGetProductsFiltered({ id: productId ?? undefined  });
  const product = products?.[0];


  return ;
}



