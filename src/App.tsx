import AdditionalLocationsModal from "@/components/modals/additionalLocationsModal";
import MapComponent from "@/components/map/mapComponent";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MapComponent />
      <AdditionalLocationsModal />
    </QueryClientProvider>
  );
}

export default App;