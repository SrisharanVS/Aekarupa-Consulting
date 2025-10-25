import { BookOpen, Heart, Star, Users, Brain, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: BookOpen,
    title: "Student Guidance",
    description: "One-on-one educational guidance tailored to each child's learning style."
  },
  {
    icon: Heart,
    title: "Parental Guidance",
    description: "Helping parents support and nurture their child's journey with compassion."
  },
  {
    icon: Star,
    title: "Astrological Guidance",
    description: "Using birth insights to understand tendencies and personality patterns."
  },
  {
    icon: Users,
    title: "Educational Training",
    description: "Structured workshops and activities for skill development."
  },
  {
    icon: Brain,
    title: "Emotional & Behavioral Support",
    description: "Addressing attention, motivation, and self-confidence."
  },
  {
    icon: Sparkles,
    title: "Other Services",
    description: "Holistic child development consultations and follow-up programs."
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Our Approach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive, personalized approach to support every aspect of your child's development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
