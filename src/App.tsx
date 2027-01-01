import AdditionalLocationsModal from "@/components/modals/additionalLocationsModal";
import MapComponent from "@/components/map/mapComponent";
import MultipleSearchResultsModal from "@/components/modals/multipleSearchResultsModal";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MapComponent />
      <AdditionalLocationsModal />
      <MultipleSearchResultsModal />
    </QueryClientProvider>
  );
}

export default App;