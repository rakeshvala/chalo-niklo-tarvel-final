import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useDestinations() {
  return useQuery({
    queryKey: [api.destinations.list.path],
    queryFn: async () => {
      const res = await fetch(api.destinations.list.path);
      if (!res.ok) throw new Error("Failed to fetch destinations");
      return api.destinations.list.responses[200].parse(await res.json());
    },
  });
}
