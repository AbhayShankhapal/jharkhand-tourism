import { Routes, Route } from "react-router-dom"
import HomePage from "../src/pages/home"
import ChatbotPage from "../src/pages/chatbot"
import MarketplacePage from "../src/pages/marketplace"
import ItineraryPage from "../src/pages/itinerary"
import MapPage from "../src/pages/map"
import FestivalsPage from "../src/pages/festivals"
import AdminPage from "../src/pages/admin"
import { ThemeProvider } from "@/components/theme-provider"

function App() {

  return (
    <>
      <ThemeProvider attribute="class">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/itinerary" element={<ItineraryPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/festivals" element={<FestivalsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </ThemeProvider>
    </>
  );
}

export default App;
