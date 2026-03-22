import { Outlet, Link, useLocation } from "react-router";
import { Heart, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Root() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top bar */}
          <div className="border-b py-2">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <a href="tel:+1234567890" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                  <Phone className="size-4" />
                  <span>(123) 456-7890</span>
                </a>
                <a href="mailto:info@careagency.com" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                  <Mail className="size-4" />
                  <span>info@careagency.com</span>
                </a>
              </div>
              <div className="text-sm">
                Available 24/7 for your care needs
              </div>
            </div>
          </div>

          {/* Main navigation */}
          <div className="flex items-center justify-between py-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Heart className="size-6 text-white" fill="white" />
              </div>
              <div>
                <div className="text-xl font-semibold text-foreground">CaringHands</div>
                <div className="text-xs text-muted-foreground">Home Care Agency</div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`hover:text-blue-600 transition-colors ${
                  isActive("/") ? "text-blue-600 font-medium" : "text-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                to="/services"
                className={`hover:text-blue-600 transition-colors ${
                  isActive("/services") ? "text-blue-600 font-medium" : "text-foreground"
                }`}
              >
                Services
              </Link>
              <Link
                to="/about"
                className={`hover:text-blue-600 transition-colors ${
                  isActive("/about") ? "text-blue-600 font-medium" : "text-foreground"
                }`}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className={`hover:text-blue-600 transition-colors ${
                  isActive("/contact") ? "text-blue-600 font-medium" : "text-foreground"
                }`}
              >
                Contact
              </Link>
              <ThemeToggle />
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link to="/contact">Get Started</Link>
              </Button>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const menu = document.getElementById("mobile-menu");
                  menu?.classList.toggle("hidden");
                }}
              >
                Menu
              </Button>
            </div>
          </div>

          {/* Mobile menu */}
          <div id="mobile-menu" className="hidden md:hidden pb-4">
            <nav className="flex flex-col gap-2">
              <Link
                to="/"
                className={`py-2 px-4 rounded hover:bg-accent transition-colors ${
                  isActive("/") ? "bg-blue-50 dark:bg-blue-950 text-blue-600" : "text-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                to="/services"
                className={`py-2 px-4 rounded hover:bg-accent transition-colors ${
                  isActive("/services") ? "bg-blue-50 dark:bg-blue-950 text-blue-600" : "text-foreground"
                }`}
              >
                Services
              </Link>
              <Link
                to="/about"
                className={`py-2 px-4 rounded hover:bg-accent transition-colors ${
                  isActive("/about") ? "bg-blue-50 dark:bg-blue-950 text-blue-600" : "text-foreground"
                }`}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className={`py-2 px-4 rounded hover:bg-accent transition-colors ${
                  isActive("/contact") ? "bg-blue-50 dark:bg-blue-950 text-blue-600" : "text-foreground"
                }`}
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Heart className="size-5 text-white" fill="white" />
                </div>
                <div className="text-lg font-semibold">CaringHands</div>
              </div>
              <p className="text-gray-400 text-sm">
                Providing compassionate, professional home care services with dedication and excellence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Personal Care</li>
                <li>Companion Care</li>
                <li>Respite Care</li>
                <li>Live-in Care</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="size-4" />
                  <span>(123) 456-7890</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="size-4" />
                  <span>info@careagency.com</span>
                </li>
                <li>123 Care Street<br />Your City, ST 12345</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 CaringHands Home Care Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}