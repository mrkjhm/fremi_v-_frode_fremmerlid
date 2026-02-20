import { Shield, Clock, Award, Users } from "lucide-react";

const features = [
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

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding bg-background">
      <div className="container-wide">
        <div className="text-center mb-16">
          {/* <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Our Strengths
          </p> */}
          <h2 className="section-title mx-auto">Why Choose Us</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <img
                  src={feature.image}
                  alt="image"
                  className="w-8 h-8 text-accent"
                />
                {/* <feature.icon className="w-8 h-8 text-accent" /> */}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
