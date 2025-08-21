import HallBookingClient from "@/components/HallBookingClient";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <Alert className="bg-blue-900/5 border-blue-900/20 text-blue-900">
        <Info className="h-4 w-4 text-blue-900" />
        <AlertTitle className="font-headline text-blue-900 font-bold">Important Notice: Lucky Draw System</AlertTitle>
        <AlertDescription>
          Hall bookings are subject to a lucky draw system due to high demand. Submitting an application does not guarantee a booking. Results of the draw will be communicated to applicants via SMS.
        </AlertDescription>
      </Alert>
      <HallBookingClient />
    </div>
  );
}
