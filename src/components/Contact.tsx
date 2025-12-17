import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      label: "Location",
      value: "Balatasan, Bulalacao, Oriental Mindoro, Philippines",
    },
    {
      icon: Phone,
      label: "Contact",
      value: "Visit us for inquiries",
    },
    {
      icon: Clock,
      label: "Open Hours",
      value: "Daily: 6:00 AM - 6:00 PM",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-3">
            Visit Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-semibold mb-6">
            Find Your Way to Paradise
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We're located in the beautiful coastal area of Bulalacao, Oriental
            Mindoro. Come visit us for an unforgettable beach experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Embed */}
          <div className="rounded-lg overflow-hidden shadow-lg border border-border h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31164.90762089789!2d121.31!3d12.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a4c5e9c9c7c6c5%3A0x8c8c8c8c8c8c8c8c!2sBulalacao%2C%20Oriental%20Mindoro!5e0!3m2!1sen!2sph!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Balatasan Beach Resort Location"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-5 bg-secondary rounded-lg"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-ocean-light/50 flex items-center justify-center">
                  <info.icon className="w-5 h-5 text-ocean-deep" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {info.label}
                  </p>
                  <p className="text-foreground font-medium">{info.value}</p>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <a
                href="https://www.google.com/maps/search/Balatasan+Bulalacao+Oriental+Mindoro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-all"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>

            <div className="p-6 bg-accent/10 rounded-lg border border-accent/20 mt-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                How to Get Here
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                From Roxas, Oriental Mindoro, take a bus or van heading south to
                Bulalacao. From the town proper, hire a tricycle to Balatasan
                Beach. The resort is accessible via a short boat ride.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;