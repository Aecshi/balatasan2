import { Users, Umbrella, Waves } from "lucide-react";
import cottageImage from "@/assets/image2.jpg";

const Cottages = () => {
  const cottageFeatures = [
    {
      icon: Users,
      label: "Fits 6-10 Guests",
    },
    {
      icon: Umbrella,
      label: "Shaded Comfort",
    },
    {
      icon: Waves,
      label: "Over the Water",
    },
  ];

  return (
    <section id="cottages" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src={cottageImage}
                alt="Traditional floating bamboo cottage on turquoise water"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep/30 to-transparent" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-ocean/10 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div>
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
              Our Floating Cottages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-semibold mb-6">
              20 Unique Floating Cottages
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Experience the magic of staying right on the water in our
              traditional Filipino-style floating cottages. Each cottage offers
              a unique vantage point to enjoy the stunning views of Bulalacao's
              crystal-clear waters while staying cool under a thatched roof.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {cottageFeatures.map((feature) => (
                <div
                  key={feature.label}
                  className="flex flex-col items-center text-center p-4 rounded-lg bg-secondary/50"
                >
                  <feature.icon className="w-6 h-6 text-ocean mb-2" />
                  <span className="text-sm text-muted-foreground">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-secondary rounded-lg border border-border">
              <p className="text-foreground font-medium mb-2">
                Perfect for Day Trips
              </p>
              <p className="text-muted-foreground text-sm">
                Our floating cottages are available for day rentals. Bring your
                family and friends for a memorable day on the water. Food and
                beverages are welcome!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cottages;