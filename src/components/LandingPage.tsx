import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Plane } from "lucide-react";

interface LandingPageProps {
  onLogin: (userType: 'tourist' | 'business') => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const handleTouristLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin('tourist');
  };

  const handleBusinessLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin('business');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-yellow-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="flex items-center gap-2">
          <Plane className="w-8 h-8 text-teal-600" />
          <span className="text-teal-900">TripGenie.lk</span>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-teal-600 hover:bg-teal-700">Login / Sign Up</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Welcome to TripGenie.lk</DialogTitle>
              <DialogDescription>
                Choose your account type to continue
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="tourist" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="tourist">Tourist</TabsTrigger>
                <TabsTrigger value="business">
                  Business
                </TabsTrigger>
              </TabsList>
              <TabsContent value="tourist">
                <form onSubmit={handleTouristLogin} className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="tourist-email">Email</Label>
                    <Input id="tourist-email" type="email" placeholder="your@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tourist-password">Password</Label>
                    <Input id="tourist-password" type="password" placeholder="••••••••" required />
                  </div>
                  <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
                    Login as Tourist
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="business">
                <div className="py-2">
                  <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 mb-4">
                    Manage your listing
                  </Badge>
                </div>
                <form onSubmit={handleBusinessLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="business-email">Business Email</Label>
                    <Input id="business-email" type="email" placeholder="business@email.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="business-password">Password</Label>
                    <Input id="business-password" type="password" placeholder="••••••••" required />
                  </div>
                  <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Login as Business
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[calc(100vh-80px)] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://static01.nyt.com/images/2019/02/03/travel/03frugal-srilanka01/merlin_148552275_74c0d250-949c-46e0-b8a1-e6d499e992cf-superJumbo.jpg?quality=75&auto=webp')",
            filter: "brightness(0.7) blur(4px)"
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-amber-300 mb-6">
            Plan Your Perfect Sri Lankan Journey
          </h1>
          <p className="text-teal-100 text-xl mb-8 font-serif">
            Discover hidden gems, create personalized itineraries, and experience the wonder of Sri Lanka with AI-powered planning
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-6">
                Start Planning Now
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Welcome to TripGenie.lk</DialogTitle>
                <DialogDescription>
                  Choose your account type to continue
                </DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="tourist" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="tourist">Tourist</TabsTrigger>
                  <TabsTrigger value="business">
                    Business
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="tourist">
                  <form onSubmit={handleTouristLogin} className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="tourist-email-2">Email</Label>
                      <Input id="tourist-email-2" type="email" placeholder="your@email.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tourist-password-2">Password</Label>
                      <Input id="tourist-password-2" type="password" placeholder="••••••••" required />
                    </div>
                    <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
                      Login as Tourist
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="business">
                  <div className="py-2">
                    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 mb-4">
                      Manage your listing
                    </Badge>
                  </div>
                  <form onSubmit={handleBusinessLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="business-email-2">Business Email</Label>
                      <Input id="business-email-2" type="email" placeholder="business@email.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="business-password-2">Password</Label>
                      <Input id="business-password-2" type="password" placeholder="••••••••" required />
                    </div>
                    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Login as Business
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}