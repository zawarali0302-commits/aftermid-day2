import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Homepage from "./pages/Homepage"


function App() {

  return (
   <>
     <QueryClientProvider client={new QueryClient()}>
       <Homepage />
     </QueryClientProvider>
   </>
  )
}

export default App
