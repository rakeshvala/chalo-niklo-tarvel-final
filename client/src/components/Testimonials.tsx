import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useReviews } from "@/hooks/use-reviews";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

export function Testimonials() {
  const { data: reviews, isLoading } = useReviews();

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">What Travelers Say</h2>
          <p className="text-muted-foreground text-lg">Real stories from our happy customers.</p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-64 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews?.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-lg relative"
              >
                <Quote className="absolute top-8 right-8 text-primary/10 w-12 h-12" />
                
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-gray-200 fill-current"}`} />
                  ))}
                </div>

                <p className="text-slate-600 mb-8 italic leading-relaxed text-lg">"{review.comment}"</p>

                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                    <AvatarImage src={review.avatarUrl || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {review.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <span className="text-sm text-muted-foreground">Verified Traveler</span>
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
