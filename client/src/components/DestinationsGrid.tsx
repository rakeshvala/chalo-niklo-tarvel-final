import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDestinations } from "@/hooks/use-destinations";
import { Skeleton } from "@/components/ui/skeleton";

export function DestinationsGrid() {
  const { data: destinations, isLoading } = useDestinations();

  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Popular Destinations</h2>
            <p className="text-muted-foreground text-lg">
              Explore our most loved travel spots curated for you.
            </p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary/80 font-semibold hidden md:flex">
            View All Destinations <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-3xl overflow-hidden h-[400px]">
                <Skeleton className="w-full h-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations?.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-md"
              >
                {/* Image */}
                <img
                  src={destination.imageUrl}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center gap-2 mb-2 text-white/80 text-sm font-medium uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Popular Choice</span>
                  </div>
                  <h3 className="text-3xl font-bold mb-2">{destination.name}</h3>
                  <p className="text-white/80 mb-6 line-clamp-2">{destination.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-secondary">{destination.price}</span>
                    <Button 
                      size="sm" 
                      className="bg-white text-slate-900 hover:bg-gray-100 rounded-full px-6 font-semibold"
                      onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
