import { LifeBuoy, Ship, Glasses, Footprints, Anchor, CircleDot } from "lucide-react";

const Rentals = () => {
  const rentalItems = [
    {
      icon: LifeBuoy,
      name: "Life Vests",
      description: "Safety-certified vests for all ages and sizes",
    },
    {
      icon: Ship,
      name: "Kayaks",
      description: "Single and tandem kayaks for water exploration",
    },
    {
      icon: Glasses,
      name: "Snorkeling Gear",
      description: "Masks, snorkels, and fins to explore underwater",
    },
    {
      icon: Footprints,
      name: "Aqua Shoes",
      description: "Protect your feet while enjoying the beach",
    },
    {
      icon: Anchor,
      name: "Floaters",
      description: "Various floaters and inflatables for fun",
    },
    {
      icon: CircleDot,
      name: "Beach Balls",
      description: "Games and activities for beach fun",
    },
  ];

  return (
    <section id="rentals" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
            Equipment Rentals
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-semibold mb-6">
            Everything You Need
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Don't worry about bringing gear – we've got you covered. Rent all
            the equipment you need for a perfect day at the beach.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rentalItems.map((item, index) => (
            <div
              key={item.name}
              className="group p-6 bg-card rounded-lg border border-border hover:border-ocean/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-ocean-light/50 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <item.icon className="w-5 h-5 text-ocean-deep group-hover:text-accent transition-colors" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-sm">
            * Rental rates vary. Please inquire at the resort for current
            pricing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Rentals;