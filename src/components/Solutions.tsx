import { Apple, BookText } from "lucide-react";

const solutions = [
  {
    icon: Apple,
    title: "Nutritional Diet Plans",
    description: "Customized diet charts to improve focus, mood, and cognitive function.",
    gradient: "from-primary/20 to-accent/20"
  },
  {
    icon: BookText,
    title: "Educative Materials",
    description: "Engaging learning tools and study materials crafted for different learning abilities.",
    gradient: "from-accent/20 to-primary/20"
  }
];

const Solutions = () => {
  return (
    <section id="solutions" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Our Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored resources to support your child's unique learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-50`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <solution.icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {solution.title}
                </h3>
                
                <p className="text-muted-foreground text-base leading-relaxed">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
