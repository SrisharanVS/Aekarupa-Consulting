"use client";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Calendar } from "lucide-react";

const Contact = () => {
  const handleBookConsultation = () => {
    console.log("Booking consultation");
    window.open('https://calendly.com/aekarupa/free-educational-consultation', '_blank');
  };
  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
              Get in Touch with Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to start your child's journey? We're here to help every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <a 
              href="https://wa.me/91XXXXXXXXXX" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group"
            >
              <div className="p-6 rounded-xl bg-background border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">+91-9842878376</p>
              </div>
            </a>

            <a 
              href="mailto:aekarupa@gmail.com"
              className="group"
            >
              <div className="p-6 rounded-xl bg-background border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">aekarupa@gmail.com</p>
              </div>
            </a>

            <a 
              href="#" 
              className="group"
            >
              <div className="p-6 rounded-xl bg-background border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">Schedule</h3>
                <p className="text-sm text-muted-foreground">Book via Calendly</p>
              </div>
            </a>
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              className="text-base px-8 py-6"
              onClick={handleBookConsultation}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book Your Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
