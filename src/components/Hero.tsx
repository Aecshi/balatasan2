import heroImage from "@/assets/hero-new-image.jpg";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Balatasan Beach Resort with floating cottage on crystal clear waters"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/40 via-ocean-deep/30 to-ocean-deep/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-sand/90 text-sm sm:text-base tracking-[0.3em] uppercase mb-4 animate-fade-up opacity-0">
            Welcome to Paradise
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-sand font-semibold leading-tight mb-6 animate-fade-up opacity-0 animation-delay-200">
            Balatasan Beach Resort
          </h1>
          <p className="text-sand/80 text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto mb-8 animate-fade-up opacity-0 animation-delay-400">
            Escape to serenity. Experience floating cottages on pristine waters
            in Bulalacao, Oriental Mindoro.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0 animation-delay-600">
            <button
              onClick={() => scrollToSection("#cottages")}
              className="px-8 py-3 bg-accent text-accent-foreground font-medium rounded-md hover:bg-accent/90 transition-all hover:scale-105 shadow-lg"
            >
              Explore Cottages
            </button>
            <button
              onClick={() => scrollToSection("#contact")}
              className="px-8 py-3 bg-sand/10 text-sand border border-sand/30 font-medium rounded-md hover:bg-sand/20 transition-all backdrop-blur-sm"
            >
              Get Directions
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-sand/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-sand/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;