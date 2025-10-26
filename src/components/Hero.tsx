"use client";
import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle } from "lucide-react";

const Hero = () => {
  const handleBookConsultation = () => {
    console.log("Booking consultation");
    window.open('https://calendly.com/aekarupa/free-educational-consultation', '_blank');
  };
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/hero-background.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background/60 to-background/80" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground max-w-4xl mx-auto leading-tight">
          Guiding Every Child Towards Brighter Learning and Growth
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-light">
          Aekarupa Consultancy empowers children with special needs through personalized educational, parental, and astrological support.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-base px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            onClick={handleBookConsultation}
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Your Free Consultation
          </Button>
          
          {/* <Button 
            size="lg" 
            variant="outline"
            className="text-base px-8 py-6 bg-background/80 backdrop-blur-sm hover:bg-background transition-all"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Contact Us
          </Button> */}
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0" />
    </section>
  );
};

export default Hero;
