const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            About Us
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-xl font-medium text-foreground">
              At Aekarupa, we believe every child is unique.
            </p>
            
            <p>
              Our approach integrates science, education, and traditional wisdom to create individualized plans that foster learning, confidence, and emotional growth.
            </p>
            
            <p>
              We work closely with families to understand each child's strengths and challenges, providing compassionate guidance every step of the way. Our team is dedicated to helping children with special needs, learning difficulties, and dyslexia reach their full potential.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-background/60 backdrop-blur-sm border border-border/50">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Children Supported</div>
            </div>
            
            <div className="p-6 rounded-xl bg-background/60 backdrop-blur-sm border border-border/50">
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            
            <div className="p-6 rounded-xl bg-background/60 backdrop-blur-sm border border-border/50">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Parent Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
