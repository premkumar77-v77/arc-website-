const Footer = () => {
  return (
    <footer className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Studio Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-light mb-6">Spatial Morph Architects</h3>
            <p className="text-black/80 mb-6 leading-relaxed max-w-md">
              We combine the art of drawing with construction techniques and 
              technology to achieve the surprising.
            </p>
            <div className="space-y-2 text-sm text-black/70">
              <p>282,CHT road Avadi, chennai 600054</p>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">Contact</h4>
            <div className="space-y-3 text-sm text-black/80">
              <p>+91 9840776920</p>
              <p>spatialmorpharchitects@gmail.com</p>
              
            </div>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-sm font-medium uppercase tracking-wider mb-6">Follow</h4>
            <div className="space-y-3">
              <a 
                href="#" 
                className="block text-sm text-black/80 hover:text-accent transition-colors duration-300"
              >
                Instagram
              </a>
              <a 
                href="#" 
                className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-300"
              >
                LinkedIn
              </a>
              <a 
                href="#" 
                className="block text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-300"
              >
                Behance
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-black/20">
          <p className="text-sm text-black/70 mb-4 md:mb-0">
            © 2024 Studio MEMM. All rights reserved.
          </p>
          <p className="text-xs text-black/50">
            Website designed by Studio MEMM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;