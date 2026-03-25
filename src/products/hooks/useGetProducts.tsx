

import { useQuery } from "@tanstack/react-query";
import { getProductsAction, } from "../actions/get-products.action";

// export const useGetProducts = () => {

//   const [data, setData] = useState<ProductResponse[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<unknown>(null);

//   useEffect(() => {
//     const loadProducts = async () => {
//       try {
//         const response = await getProductsAction();
//         setData(response);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     loadProducts();
//   }, []);

//   return {
//     data,
//     isLoading,
//     error,
//   };
// };


export const useGetProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => getProductsAction(),
    staleTime: 1000 * 60 * 5,
  });
};