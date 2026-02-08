import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookingSchema } from "@shared/routes";
import { useCreateBooking } from "@/hooks/use-bookings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import type { z } from "zod";
import { useDestinations } from "@/hooks/use-destinations";

type BookingFormValues = z.infer<typeof insertBookingSchema>;

export function BookingForm() {
  const { mutate, isPending } = useCreateBooking();
  const { data: destinations } = useDestinations();
  
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(insertBookingSchema),
    defaultValues: {
      travelers: 1,
    }
  });

  const onSubmit = (data: BookingFormValues) => {
    mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <section id="booking" className="py-24 relative overflow-hidden">
      {/* Background with parallax-like feel */}
      <div className="absolute inset-0 z-0">
        {/* Unsplash image: Plane window view */}
        <img 
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
          alt="Booking Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-primary/80" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Text Content */}
          <div className="flex-1 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-lg">
              Fill out the form and our travel experts will get back to you with the perfect itinerary within 24 hours.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-3xl font-bold text-secondary mb-1">10k+</h4>
                <p className="text-blue-100">Happy Travelers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-secondary mb-1">50+</h4>
                <p className="text-blue-100">Destinations</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-secondary mb-1">24/7</h4>
                <p className="text-blue-100">Support Available</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-secondary mb-1">4.9</h4>
                <p className="text-blue-100">Star Rating</p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <Card className="flex-1 w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border-none">
            <h3 className="text-2xl font-bold mb-6 text-slate-900">Book Your Trip</h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  {...form.register("name")} 
                  className="h-12 rounded-xl bg-gray-50 border-gray-200 focus:ring-primary focus:border-primary"
                />
                {form.formState.errors.name && (
                  <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="+91 98765 43210" 
                  {...form.register("phone")}
                  className="h-12 rounded-xl bg-gray-50 border-gray-200"
                />
                {form.formState.errors.phone && (
                  <p className="text-sm text-red-500">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Select 
                  onValueChange={(val) => form.setValue("destination", val)}
                  defaultValue={form.getValues("destination")}
                >
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select Destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {destinations?.map(d => (
                      <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
                    )) || (
                      <>
                        <SelectItem value="Dubai">Dubai</SelectItem>
                        <SelectItem value="Goa">Goa</SelectItem>
                        <SelectItem value="Bali">Bali</SelectItem>
                        <SelectItem value="Thailand">Thailand</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
                {form.formState.errors.destination && (
                  <p className="text-sm text-red-500">{form.formState.errors.destination.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Travel Date</Label>
                  <Input 
                    id="date" 
                    type="date" 
                    {...form.register("travelDate")}
                    className="h-12 rounded-xl bg-gray-50 border-gray-200"
                  />
                  {form.formState.errors.travelDate && (
                    <p className="text-sm text-red-500">{form.formState.errors.travelDate.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelers">Travelers</Label>
                  <Input 
                    id="travelers" 
                    type="number" 
                    min="1"
                    {...form.register("travelers", { valueAsNumber: true })}
                    className="h-12 rounded-xl bg-gray-50 border-gray-200"
                  />
                  {form.formState.errors.travelers && (
                    <p className="text-sm text-red-500">{form.formState.errors.travelers.message}</p>
                  )}
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-lg rounded-xl font-bold bg-secondary hover:bg-secondary/90 text-white mt-4"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...
                  </>
                ) : "Confirm Request"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
