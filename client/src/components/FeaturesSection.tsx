import { motion } from "framer-motion";
import { Tag, Headphones, Users, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Tag,
    title: "Best Price Guarantee",
    description: "We price match to ensure you get the absolute best deal for your vacation."
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "Our dedicated team is available round the clock to assist you anywhere."
  },
  {
    icon: Users,
    title: "Trusted by 10,000+",
    description: "Join our growing community of happy travelers exploring the world."
  },
  {
    icon: ShieldCheck,
    title: "Easy & Secure Booking",
    description: "Your data is safe with us. Enjoy a seamless and secure booking experience."
  }
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">Why Choose Us?</h2>
          <p className="text-muted-foreground text-lg">We go the extra mile to make your trip unforgettable.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 text-primary mb-6 shadow-sm">
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
