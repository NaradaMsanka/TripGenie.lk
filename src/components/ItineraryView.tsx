import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Plane, MapPin, Clock, ArrowLeft, Sparkles } from "lucide-react";
import { Venue } from "../data/mockData";

interface ItineraryViewProps {
  selectedVenues: Venue[];
  onBack: () => void;
  onLogout: () => void;
}

export function ItineraryView({ selectedVenues, onBack, onLogout }: ItineraryViewProps) {
  const generateAIGuide = () => {
    if (selectedVenues.length === 0) return "";

    const destination = selectedVenues[0].destination;
    const timeSlots = ["morning", "late morning", "afternoon", "evening"];
    
    let guide = `Here is your optimized guide for ${destination}.\n\n`;
    
    selectedVenues.forEach((venue, index) => {
      const timeSlot = timeSlots[index % timeSlots.length];
      let activity = "";
      
      if (venue.category === "Cafes" || venue.category === "Restaurants") {
        activity = index === 0 ? "breakfast" : index === selectedVenues.length - 1 ? "dinner" : "lunch";
        guide += `🍽️ Start your ${timeSlot} with ${activity} at ${venue.name}. ${venue.description}\n\n`;
      } else if (venue.category === "Temples") {
        guide += `🛕 In the ${timeSlot}, visit ${venue.name}. ${venue.description} Allow 1-2 hours for exploration.\n\n`;
      } else if (venue.category === "Parks") {
        guide += `🌳 Spend your ${timeSlot} at ${venue.name}. ${venue.description} Perfect for relaxation and photography.\n\n`;
      } else if (venue.category === "Hotels") {
        guide += `🏨 Check in at ${venue.name}. ${venue.description}\n\n`;
      } else {
        guide += `📍 In the ${timeSlot}, head to ${venue.name}. ${venue.description}\n\n`;
      }
    });
    
    guide += `\n💡 Pro Tips:\n`;
    guide += `• Start early to avoid crowds and heat\n`;
    guide += `• Stay hydrated and carry sunscreen\n`;
    guide += `• Dress modestly when visiting religious sites\n`;
    guide += `• Try local street food for an authentic experience\n`;
    guide += `• Book tickets in advance for popular attractions`;
    
    return guide;
  };

  const getTimeForIndex = (index: number) => {
    const times = ["8:00 AM", "10:30 AM", "1:00 PM", "4:00 PM", "7:00 PM"];
    return times[index % times.length];
  };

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
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Planner
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-teal-600" />
            <h1 className="text-teal-900">Your AI-Generated Itinerary</h1>
          </div>
          <p className="text-gray-600">
            We've created the perfect day plan based on your selections
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Timeline */}
          <div>
            <Card className="bg-white p-6">
              <h2 className="mb-6 text-teal-900">Timeline View</h2>
              <div className="space-y-6">
                {selectedVenues.map((venue, index) => (
                  <div key={venue.id} className="relative">
                    {/* Timeline Line */}
                    {index < selectedVenues.length - 1 && (
                      <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 to-emerald-400" />
                    )}
                    
                    <div className="flex gap-4">
                      {/* Time Badge */}
                      <div className="relative z-10">
                        <Badge className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white hover:from-teal-600 hover:to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center p-0">
                          <Clock className="w-5 h-5" />
                        </Badge>
                        <p className="text-xs text-center mt-2 text-gray-600 whitespace-nowrap">
                          {getTimeForIndex(index)}
                        </p>
                      </div>

                      {/* Venue Card */}
                      <div className="flex-1 pb-4">
                        <div className="bg-gradient-to-br from-white to-teal-50 rounded-lg border border-teal-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex gap-4 p-4">
                            <img
                              src={venue.image}
                              alt={venue.name}
                              className="w-24 h-24 object-cover rounded-lg shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h4 className="text-gray-900">{venue.name}</h4>
                                <Badge variant="outline" className="shrink-0 text-xs">
                                  {venue.category}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-1 text-gray-600 mb-2">
                                <MapPin className="w-3 h-3" />
                                <p className="text-xs">{venue.destination}</p>
                              </div>
                              <p className="text-xs text-gray-600 line-clamp-2">
                                {venue.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Side - AI Guide */}
          <div>
            <Card className="bg-gradient-to-br from-teal-600 to-emerald-600 text-white p-6 sticky top-8">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6" />
                <h2 className="text-white">AI Travel Guide</h2>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <p className="text-white/95 text-sm whitespace-pre-line leading-relaxed">
                  {generateAIGuide()}
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-xs text-white/80 mb-3">
                  ✨ This itinerary was optimized by AI based on location proximity, opening hours, and visitor preferences
                </p>
                <Button 
                  onClick={onBack}
                  variant="secondary"
                  className="w-full"
                >
                  Modify Plan
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
