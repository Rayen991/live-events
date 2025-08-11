"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import useSWR from "swr";
import Image from "next/image";
import { Button } from "../../../../components/ui/button";
import { useToast } from "../../../../components/ui/use-toast";
import { Skeleton } from "../../../../components/ui/skeleton";
import { CalendarIcon, MapPinIcon } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;
  const { toast } = useToast();
  const [isRegistering, setIsRegistering] = React.useState(false);
  const [isRegistered, setIsRegistered] = React.useState(false);

  const {
    data: event,
    error,
    isLoading,
  } = useSWR(`/api/events/${eventId}`, fetcher);

  const handleRegister = async () => {
    setIsRegistering(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ eventId, userId: "mock-user-123" }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast({
          title: "Registration Successful!",
          description: result.message,
          variant: "default",
        });
        setIsRegistered(true);
      } else {
        toast({
          title: "Registration Failed",
          description: result.message || "Something went wrong.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Could not connect to the registration service.",
        variant: "destructive",
      });
    } finally {
      setIsRegistering(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-[300px] w-full rounded-lg mb-8" />
        <Skeleton className="h-10 w-3/4 mb-4" />
        <Skeleton className="h-6 w-1/2 mb-2" />
        <Skeleton className="h-6 w-1/3 mb-4" />
        <Skeleton className="h-24 w-full mb-8" />
        <Skeleton className="h-10 w-48" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
        <p className="text-muted-foreground">
          The event you are looking for does not exist or an error occurred.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Go back to events</Link>
        </Button>
      </div>
    );
  }

  const formattedDate = format(new Date(event.date), "PPPP"); // e.g., Sunday, October 5th, 2025

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="outline" className="mb-6 bg-transparent">
        <Link href="/">← Back to Events</Link>
      </Button>

      <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8">
        <Image
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

      <div className="flex items-center gap-4 text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <CalendarIcon className="h-5 w-5" />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPinIcon className="h-5 w-5" />
          <span>{event.location}</span>
        </div>
      </div>

      <p className="text-lg leading-relaxed mb-8">{event.description}</p>

      <Button
        onClick={handleRegister}
        disabled={isRegistering || isRegistered}
        className="w-full sm:w-auto"
      >
        {isRegistering
          ? "Registering..."
          : isRegistered
          ? "Registered!"
          : "Register Now"}
      </Button>
    </div>
  );
}
