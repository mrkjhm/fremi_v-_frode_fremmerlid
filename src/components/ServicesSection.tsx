import { Wrench, Building2, HardHat } from "lucide-react";

const services = [
  {
    image: "https://www.fremi.no/uploads/0BAUfxHf/ico_Finance_142__c59b731.svg",
    title: "Let professionals do the job",
    description:
      "ITo ensure the job is done correctly, and to avoid surprises, it is always best to let professionals do the job.",
  },
  {
    image: "https://www.fremi.no/uploads/xrh6WQL5/ico_Finance_035__c59b731.svg",
    title: "At the agreed time and price",
    description:
      "We keep our promises and keep you, the customer, updated at all times.",
  },
  {
    image:
      "https://www.fremi.no/uploads/43ajkJVa/ico_Education_088__c59b731.svg",
    title: "Flexible player",
    description:
      "We map the customer's needs and then adapt a solution that both partners are satisfied with.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-wide">
        {/* <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="section-title mx-auto">Our Services</h2>
          <p className="section-subtitle mx-auto">
            Lorem ipsum dolor sit amet consectetur,
          </p>
        </div> */}
        <div className="text-center grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-lg p-8 shadow-sm card-lift border border-border"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <img
                  src={service.image}
                  alt="image"
                  className="w-8 h-8 text-accent"
                />
                {/* <feature.icon className="w-8 h-8 text-accent" /> */}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
