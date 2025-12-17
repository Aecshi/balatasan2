import { Compass, Sun, Heart, Users, Shield, Utensils } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Compass,
      title: "Perfect Location",
      description:
        "Nestled in the heart of Bulalacao, Oriental Mindoro, surrounded by crystal-clear waters and pristine shores.",
    },
    {
      icon: Sun,
      title: "Tropical Paradise",
      description:
        "Bask in the warm Philippine sun while enjoying the gentle sea breeze and stunning ocean views.",
    },
    {
      icon: Heart,
      title: "Unforgettable Experience",
      description:
        "Create lasting memories with family and friends in our unique floating cottages over the sea.",
    },
  ];

  const amenities = [
    {
      icon: Users,
      title: "Family-Friendly",
      description: "Perfect destination for families, couples, and groups looking for a memorable vacation.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Modern safety features and 24/7 security to ensure your peace of mind during your stay.",
    },
    {
      icon: Utensils,
      title: "Dining Experience",
      description: "Enjoy fresh local cuisine and international dishes with spectacular waterfront views.",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
            About Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-semibold mb-6">
            Your Seaside Sanctuary
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Balatasan Beach Resort offers a unique escape from the everyday.
            Located in the beautiful coastal town of Bulalacao, Oriental
            Mindoro, our resort provides the perfect setting for relaxation and
            adventure on the water.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ocean-light/50 text-ocean-deep mb-6 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Our Story Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-card/50 border border-border rounded-lg p-8 lg:p-12">
            <h3 className="font-display text-2xl lg:text-3xl text-foreground font-semibold mb-6">
              Our Story
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Balatasan Beach Resort was born from a passion to share the natural beauty and 
              tranquility of the waters off Bulalacao. What started as a small vision has grown 
              into a beloved destination for travelers seeking authentic Filipino hospitality combined 
              with world-class comfort.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our floating cottages represent a harmonious blend of tradition and modernity, offering 
              guests an immersive experience with nature while maintaining all the conveniences of a 
              premium resort. We're committed to sustainable tourism practices that protect our beautiful 
              coastal environment for future generations.
            </p>
          </div>
        </div>

        {/* Additional Amenities Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="text-center mb-12">
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
              Why Choose Us
            </p>
            <h3 className="font-display text-2xl lg:text-3xl text-foreground font-semibold">
              World-Class Amenities
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={amenity.title}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-6 group-hover:bg-accent/20 transition-colors">
                  <amenity.icon className="w-7 h-7" />
                </div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-3">
                  {amenity.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-ocean/10 border border-ocean-light rounded-lg p-8 lg:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-display text-3xl lg:text-4xl text-accent font-bold mb-2">
                15+
              </p>
              <p className="text-muted-foreground font-medium">Floating Cottages</p>
            </div>
            <div>
              <p className="font-display text-3xl lg:text-4xl text-accent font-bold mb-2">
                5000+
              </p>
              <p className="text-muted-foreground font-medium">Happy Guests</p>
            </div>
            <div>
              <p className="font-display text-3xl lg:text-4xl text-accent font-bold mb-2">
                24/7
              </p>
              <p className="text-muted-foreground font-medium">Guest Support</p>
            </div>
            <div>
              <p className="font-display text-3xl lg:text-4xl text-accent font-bold mb-2">
                10+
              </p>
              <p className="text-muted-foreground font-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;