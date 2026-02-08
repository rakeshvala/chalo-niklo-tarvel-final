import { motion } from "framer-motion";
import { Plane, Building2, Map, FileCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Best deals on domestic and international flights with zero hidden fees."
  },
  {
    icon: Building2,
    title: "Hotel Reservation",
    description: "Luxury stays to budget-friendly hotels, curated just for your comfort."
  },
  {
    icon: Map,
    title: "Holiday Packages",
    description: "Customized tour packages for families, couples, and solo travelers."
  },
  {
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Hassle-free visa documentation and processing support."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">Our Premium Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We provide comprehensive travel solutions to make your journey seamless and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white group">
                <CardContent className="p-8 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
