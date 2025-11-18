import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { TouristDashboard } from "./components/TouristDashboard";
import { ItineraryView } from "./components/ItineraryView";
import { BusinessDashboard } from "./components/BusinessDashboard";
import { Venue } from "./data/mockData";

type Page = "landing" | "tourist" | "itinerary" | "business";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [selectedVenues, setSelectedVenues] = useState<Venue[]>([]);

  const handleLogin = (userType: 'tourist' | 'business') => {
    if (userType === 'tourist') {
      setCurrentPage('tourist');
    } else {
      setCurrentPage('business');
    }
  };

  const handleGeneratePlan = (venues: Venue[]) => {
    setSelectedVenues(venues);
    setCurrentPage('itinerary');
  };

  const handleBackToPlanner = () => {
    setCurrentPage('tourist');
  };

  const handleLogout = () => {
    setCurrentPage('landing');
    setSelectedVenues([]);
  };

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onLogin={handleLogin} />
      )}
      {currentPage === 'tourist' && (
        <TouristDashboard 
          onGeneratePlan={handleGeneratePlan}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'itinerary' && (
        <ItineraryView 
          selectedVenues={selectedVenues}
          onBack={handleBackToPlanner}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'business' && (
        <BusinessDashboard onLogout={handleLogout} />
      )}
    </>
  );
}
