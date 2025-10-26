import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Aekarupa helped our child rediscover joy in learning. Their compassionate team guided us every step of the way.",
    author: "Parent of 8-year-old",
    role: "Special Needs Support"
  },
  {
    quote: "The personalized approach made all the difference. Our daughter's confidence has grown tremendously.",
    author: "Parent of 10-year-old",
    role: "Learning Difficulties Support"
  },
  {
    quote: "Finally, a consultancy that truly understands the unique needs of every child. Highly recommended!",
    author: "Parent of 7-year-old",
    role: "Learning Difficulties"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            What Parents Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from families we've had the privilege to support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative p-8 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <Quote className="h-10 w-10 text-primary/20 mb-4" />
              
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              
              <div className="border-t border-border/50 pt-4">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
