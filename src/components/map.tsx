"use client";

import { Card } from "@/components/ui/card";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";

export function Map() {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Card className="aspect-square w-full flex items-center justify-center bg-muted rounded-lg shadow-lg">
        <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
      </Card>
    );
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <Card className="aspect-square w-full rounded-lg overflow-hidden shadow-lg">
      <div className="w-full h-full bg-muted flex items-center justify-center p-8 text-center">
        {apiKey ? (
          <p className="text-muted-foreground">
            Map would be here. <br />
            (API key detected, but map library is not implemented for this demo)
          </p>
        ) : (
          <div>
            <p className="text-muted-foreground font-semibold">Google Map</p>
            <p className="text-sm text-muted-foreground mt-2">
              To display the map, please add your Google Maps API Key as{' '}
              <code className="bg-primary/10 text-primary p-1 rounded-sm text-xs">
                NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
              </code>{' '}
              to your <code className="bg-primary/10 text-primary p-1 rounded-sm text-xs">.env.local</code> file.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
