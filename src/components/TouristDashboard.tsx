import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Star, Plus, Trash2, Plane, Sparkles } from "lucide-react";
import { venues, destinations, categories, Venue } from "../data/mockData";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";

interface TouristDashboardProps {
  onGeneratePlan: (selectedVenues: Venue[]) => void;
  onLogout: () => void;
}

export function TouristDashboard({ onGeneratePlan, onLogout }: TouristDashboardProps) {
  const [selectedDestination, setSelectedDestination] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [itinerary, setItinerary] = useState<Venue[]>([]);

  const filteredVenues = venues.filter((venue) => {
    const matchesDestination = selectedDestination === "All" || venue.destination === selectedDestination;
    const matchesCategory = selectedCategory === "All" || venue.category === selectedCategory;
    return matchesDestination && matchesCategory;
  }).sort((a, b) => (b.isPromoted ? 1 : 0) - (a.isPromoted ? 1 : 0));

  const addToItinerary = (venue: Venue) => {
    if (!itinerary.find((v) => v.id === venue.id)) {
      setItinerary([...itinerary, venue]);
    }
  };

  const removeFromItinerary = (venueId: string) => {
    setItinerary(itinerary.filter((v) => v.id !== venueId));
  };

  const handleGeneratePlan = () => {
    if (itinerary.length > 0) {
      onGeneratePlan(itinerary);
    }
  };

  const ItineraryContent = () => (
    <>
      <div className="flex-1 overflow-y-auto">
        {itinerary.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Add places to start building your itinerary</p>
          </div>
        ) : (
          <div className="space-y-3">
            {itinerary.map((venue) => (
              <div
                key={venue.id}
                className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-teal-300 transition-colors"
              >
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{venue.name}</p>
                  <p className="text-xs text-gray-500">{venue.destination}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFromItinerary(venue.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="border-t pt-4 mt-4">
        <Button
          onClick={handleGeneratePlan}
          disabled={itinerary.length === 0}
          className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 py-6"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Generate AI Plan ({itinerary.length})
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-yellow-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <Plane className="w-8 h-8 text-teal-600" />
          <span className="text-teal-900">TripGenie.lk</span>
        </div>
        <Button variant="outline" onClick={onLogout}>
          Logout
        </Button>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="mb-4 text-teal-900">Discover Sri Lanka</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700">Select Destination</label>
              <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a destination" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((dest) => (
                    <SelectItem key={dest} value={dest}>
                      {dest}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">Select Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results and Itinerary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Results Panel */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-gray-800">
              {filteredVenues.length} Places Found
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVenues.map((venue) => (
                <Card
                  key={venue.id}
                  className={`overflow-hidden hover:shadow-lg transition-shadow ${
                    venue.isPromoted ? "border-2 border-amber-400 shadow-md" : ""
                  }`}
                >
                  {venue.isPromoted && (
                    <div className="bg-gradient-to-r from-amber-400 to-yellow-400 px-3 py-1">
                      <Badge className="bg-white text-amber-800 hover:bg-white text-xs">
                        ⭐ Promoted
                      </Badge>
                    </div>
                  )}
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="mb-2 text-gray-900">{venue.name}</h4>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-700">{venue.rating}/5</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{venue.description}</p>
                    <Button
                      onClick={() => addToItinerary(venue)}
                      disabled={!!itinerary.find((v) => v.id === venue.id)}
                      className="w-full bg-teal-600 hover:bg-teal-700"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {itinerary.find((v) => v.id === venue.id) ? "Added" : "Add to Plan"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8 max-h-[calc(100vh-6rem)] flex flex-col">
              <h3 className="mb-4 text-teal-900">My Itinerary</h3>
              <ItineraryContent />
            </div>
          </div>

          {/* Mobile Floating Button & Sheet */}
          <div className="lg:hidden fixed bottom-6 right-6 z-50">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  size="lg"
                  className="rounded-full w-16 h-16 shadow-lg bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700"
                >
                  <div className="relative">
                    <Sparkles className="w-6 h-6" />
                    {itinerary.length > 0 && (
                      <Badge className="absolute -top-2 -right-2 bg-red-500 text-white h-5 w-5 flex items-center justify-center p-0 text-xs">
                        {itinerary.length}
                      </Badge>
                    )}
                  </div>
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh] flex flex-col">
                <SheetHeader>
                  <SheetTitle className="text-teal-900">My Itinerary</SheetTitle>
                </SheetHeader>
                <div className="flex-1 flex flex-col mt-4 overflow-hidden">
                  <ItineraryContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
}
