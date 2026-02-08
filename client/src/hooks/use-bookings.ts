import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateBookingInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateBooking() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: CreateBookingInput) => {
      const res = await fetch(api.bookings.create.path, {
        method: api.bookings.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to create booking");
      }

      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Request Sent! ✈️",
        description: "We'll contact you shortly to confirm your trip.",
        variant: "default",
      });
      // In a real app, we might invalidate a list of bookings if the user was an admin
    },
    onError: (error: Error) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
