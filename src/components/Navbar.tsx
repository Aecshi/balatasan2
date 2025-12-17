import { useState } from "react";
import { Menu, X, Waves, LogOut, Upload, Camera } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { uploadProfilePicture } from "../lib/storageService";
import { useToast } from "../hooks/use-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const handleProfilePictureUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !user?.id) return;

    setUploading(true);
    try {
      const publicUrl = await uploadProfilePicture(file, user.id);
      setProfilePicture(publicUrl);
      toast({
        title: "Success",
        description: "Profile picture uploaded successfully!",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to upload image";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#cottages", label: "Cottages" },
    { href: "#rentals", label: "Rentals" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="flex items-center gap-2 text-primary hover:text-ocean transition-colors"
          >
            <Waves className="h-6 w-6 lg:h-8 lg:w-8" />
            <span className="font-display text-lg lg:text-xl font-semibold tracking-tight">
              Balatasan
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
            
            {/* Auth Section - Desktop */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  Welcome, <span className="text-accent font-semibold cursor-pointer">{user.first_name || user.email}</span>
                </button>

                {/* Profile Modal */}
                {showProfile && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowProfile(false)}
                    />
                    
                    {/* Modal */}
                    <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-lg p-6 w-96 z-50 animate-fade-in">
                      <h3 className="text-lg font-semibold text-foreground mb-4">Profile</h3>
                      
                      {/* Profile Picture Section */}
                      <div className="mb-6 pb-6 border-b border-border">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            {profilePicture ? (
                              <img
                                src={profilePicture}
                                alt="Profile"
                                className="h-20 w-20 rounded-full object-cover border-2 border-accent"
                              />
                            ) : (
                              <div className="h-20 w-20 rounded-full bg-muted border-2 border-accent flex items-center justify-center">
                                <Camera className="h-8 w-8 text-muted-foreground" />
                              </div>
                            )}
                            <label
                              htmlFor="profile-picture"
                              className="absolute bottom-0 right-0 p-1.5 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-all cursor-pointer shadow-md"
                            >
                              <Upload className="h-4 w-4" />
                            </label>
                          </div>
                          <div className="flex-1">
                            <input
                              id="profile-picture"
                              type="file"
                              accept="image/*"
                              onChange={handleProfilePictureUpload}
                              disabled={uploading}
                              className="hidden"
                            />
                            <p className="text-sm text-muted-foreground">
                              {uploading ? "Uploading..." : "Click the camera icon to upload a profile picture"}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Max 5MB • JPG, PNG, WebP, GIF
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-6 border-b border-border pb-6">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Name:</span>
                          <span className="font-medium text-foreground">{user.first_name} {user.last_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email:</span>
                          <span className="font-medium text-foreground">{user.email}</span>
                        </div>
                        {user.phone_number && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Phone:</span>
                            <span className="font-medium text-foreground">{user.phone_number}</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          logout();
                          setShowProfile(false);
                        }}
                        className="w-full px-4 py-2 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                {/* Signup Button */}
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-transparent text-accent border border-accent font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-all"
                >
                  Sign Up
                </Link>

                {/* Login Button */}
                <Link
                  to="/login"
                  className="px-6 py-2 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all hover:scale-105 shadow-md"
                >
                  Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-base font-medium text-muted-foreground hover:text-primary transition-colors px-2 py-1"
                >
                  {link.label}
                </a>
              ))}
              
              {/* Auth Section - Mobile */}
              {user ? (
                <div className="border-t border-border pt-3 mt-3">
                  <button
                    onClick={() => setShowProfile(!showProfile)}
                    className="w-full px-2 py-2 text-sm font-medium text-foreground hover:text-accent transition-colors text-left"
                  >
                    Welcome, <span className="text-accent font-semibold cursor-pointer">{user.first_name || user.email}</span>
                  </button>

                  {/* Mobile Profile Modal */}
                  {showProfile && (
                    <div className="mt-3 bg-card border border-border rounded-lg p-4 space-y-4">
                      {/* Profile Picture Section */}
                      <div className="pb-4 border-b border-border">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            {profilePicture ? (
                              <img
                                src={profilePicture}
                                alt="Profile"
                                className="h-16 w-16 rounded-full object-cover border-2 border-accent"
                              />
                            ) : (
                              <div className="h-16 w-16 rounded-full bg-muted border-2 border-accent flex items-center justify-center">
                                <Camera className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                            <label
                              htmlFor="mobile-profile-picture"
                              className="absolute bottom-0 right-0 p-1 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-all cursor-pointer shadow-md"
                            >
                              <Upload className="h-3.5 w-3.5" />
                            </label>
                          </div>
                          <div className="flex-1">
                            <input
                              id="mobile-profile-picture"
                              type="file"
                              accept="image/*"
                              onChange={handleProfilePictureUpload}
                              disabled={uploading}
                              className="hidden"
                            />
                            <p className="text-xs text-muted-foreground">
                              {uploading ? "Uploading..." : "Tap to upload profile picture"}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2 border-b border-border pb-4">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground text-sm">Name:</span>
                          <span className="font-medium text-foreground text-sm">{user.first_name} {user.last_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground text-sm">Email:</span>
                          <span className="font-medium text-foreground text-sm">{user.email}</span>
                        </div>
                        {user.phone_number && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground text-sm">Phone:</span>
                            <span className="font-medium text-foreground text-sm">{user.phone_number}</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          logout();
                          setShowProfile(false);
                        }}
                        className="w-full px-4 py-2 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all flex items-center justify-center gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Mobile Signup Button */}
                  <Link
                    to="/signup"
                    className="block px-4 py-2 bg-transparent text-accent border border-accent font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-all text-center"
                  >
                    Sign Up
                  </Link>

                  {/* Mobile Login Button */}
                  <Link
                    to="/login"
                    className="block px-4 py-2 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all text-center"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;