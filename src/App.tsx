import { RouterProvider } from "react-router"
import { AppRouter } from "./router/app.router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"


const queryClient = new QueryClient();

export const App = () => {
  return (
    <>
      <QueryClientProvider client={queryClient}>

        <RouterProvider router={AppRouter} />
      </QueryClientProvider>
    </>
  )
}
