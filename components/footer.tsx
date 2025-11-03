export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-border mt-8 sm:mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <h3 className="font-bold text-base sm:text-lg mb-2">SalesAnalytics</h3>
            <p className="text-xs sm:text-sm opacity-90">Professional e-commerce sales data analysis platform</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-3">Features</h4>
            <ul className="text-xs sm:text-sm space-y-1 opacity-90">
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  Data Upload
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  Reports
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm sm:text-base mb-3">Support</h4>
            <ul className="text-xs sm:text-sm space-y-1 opacity-90">
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity duration-200">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm opacity-90">
          <p>&copy; 2025 SalesAnalytics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
