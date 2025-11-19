import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { Plane, Upload, TrendingUp, CheckCircle2, Star } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface BusinessDashboardProps {
  onLogout: () => void;
}

export function BusinessDashboard({ onLogout }: BusinessDashboardProps) {
  const [businessName, setBusinessName] = useState("Empire Cafe");
  const [description, setDescription] = useState("A charming colonial-era cafe serving authentic Sri Lankan tea and pastries");
  const [category] = useState("Cafes");
  const [location] = useState("Kandy");
  const [isPromoted, setIsPromoted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
  ]);

  const handlePromotionToggle = (checked: boolean) => {
    setIsPromoted(checked);
    if (checked) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  };

  const handleImageUpload = () => {
    // Simulate image upload
    const newImage = "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80";
    setUploadedImages([...uploadedImages, newImage]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-yellow-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <Plane className="w-8 h-8 text-emerald-600" />
          <span className="text-emerald-900">TripGenie.lk</span>
          <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 ml-2">
            Business Portal
          </Badge>
        </div>
        <Button variant="outline" onClick={onLogout}>
          Logout
        </Button>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-emerald-900 mb-2">Business Dashboard</h1>
          <p className="text-gray-600">
            Manage your listing and boost your visibility to travelers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Editor - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card className="p-6">
              <h2 className="mb-6 text-emerald-900">Business Profile</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="business-name">Business Name</Label>
                  <Input
                    id="business-name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-2 min-h-[120px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Category</Label>
                    <Input value={category} disabled className="mt-2 bg-gray-50" />
                  </div>
                  <div>
                    <Label>Location</Label>
                    <Input value={location} disabled className="mt-2 bg-gray-50" />
                  </div>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Save Changes
                </Button>
              </div>
            </Card>

            {/* Photo Management */}
            <Card className="p-6">
              <h2 className="mb-6 text-emerald-900">Photo Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {uploadedImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Business photo ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <Button
                        variant="secondary"
                        size="sm"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={handleImageUpload}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload New Photo
              </Button>
            </Card>

            {/* Statistics */}
            <Card className="p-6">
              <h2 className="mb-6 text-emerald-900">Performance Stats</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl text-blue-600 mb-1">1,247</p>
                  <p className="text-sm text-gray-600">Profile Views</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-3xl text-green-600 mb-1">89</p>
                  <p className="text-sm text-gray-600">Saved to Plans</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-3xl text-yellow-600 mb-1">4.5</p>
                  <p className="text-sm text-gray-600">Average Rating</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Promotion Tool - Right Side */}
          <div className="space-y-6">
            <Card className="p-6 border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6 text-amber-600" />
                <h2 className="text-amber-900">Boost Visibility</h2>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-gray-700 mb-4">
                  Appear at the top of search results and attract more customers with Pro Promotion
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <h4 className="mb-3 text-amber-900">Pro Benefits</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                      <span>Featured placement in search results</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                      <span>Highlighted with special badge</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                      <span>3x more visibility to travelers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                      <span>Priority customer support</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white rounded-lg mb-4">
                <div>
                  <Label htmlFor="promotion-toggle" className="cursor-pointer">
                    Activate Pro Promotion
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    {isPromoted ? "Active" : "Inactive"}
                  </p>
                </div>
                <Switch
                  id="promotion-toggle"
                  checked={isPromoted}
                  onCheckedChange={handlePromotionToggle}
                />
              </div>

              {showSuccess && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Success!</strong> Your business is now appearing at the top of search results for "{category} in {location}"
                  </AlertDescription>
                </Alert>
              )}

              {!isPromoted && (
                <div className="text-center pt-4 border-t">
                  <p className="text-lg text-amber-900 mb-1">
                    $99 / month
                  </p>
                  <p className="text-xs text-gray-500">
                    Cancel anytime
                  </p>
                </div>
              )}
            </Card>

            {/* Current Status */}
            <Card className="p-6">
              <h3 className="mb-4 text-emerald-900">Listing Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Profile Completion</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    100%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Verification</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    Verified
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Pro Status</span>
                  <Badge 
                    variant="outline" 
                    className={isPromoted 
                      ? "bg-amber-50 text-amber-700 border-amber-200" 
                      : "bg-gray-50 text-gray-600 border-gray-200"
                    }
                  >
                    {isPromoted ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
