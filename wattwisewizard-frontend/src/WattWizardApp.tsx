import { RouterProvider } from "react-router"
import { appRouter } from "./app.router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

export const queryClient = new QueryClient();

export const WattWizardApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={appRouter}/>
    </QueryClientProvider>
    
  )
}
