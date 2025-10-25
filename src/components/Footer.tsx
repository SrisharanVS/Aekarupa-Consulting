import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container-custom">
        <div className="text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-playfair font-bold">
            Aekarupa Consultancy
          </h3>
          
          <p className="text-background/80 max-w-md mx-auto">
            Empowering Children. Supporting Families. Building Brighter Futures.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-sm text-background/70 pt-4">
            <span>© 2025 Aekarupa Consultancy. All Rights Reserved.</span>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-sm text-background/60">
            <span>Made with</span>
            <Heart className="h-4 w-4 fill-current" />
            <span>for every child's journey</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
