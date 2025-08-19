"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestHall, type SuggestHallOutput } from "@/ai/flows/suggest-hall";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, PartyPopper } from "lucide-react";

const suggestionSchema = z.object({
  eventDescription: z.string().min(20, "Please provide a more detailed description (at least 20 characters)."),
  expectedAttendees: z.coerce.number().min(1, "There must be at least 1 attendee."),
});

type SuggestionFormValues = z.infer<typeof suggestionSchema>;

export default function AiSuggestionClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestHallOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      eventDescription: "",
      expectedAttendees: 50,
    },
  });

  const onSubmit = async (data: SuggestionFormValues) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await suggestHall(data);
      setResult(res);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="eventDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A corporate conference with keynote speakers, or a wedding reception with a dance floor."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="expectedAttendees"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expected Number of Attendees</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Thinking..." : "Get Suggestions"}
            </Button>
          </CardFooter>
        </form>
      </Form>

      {loading && (
        <div className="px-6 pb-6 space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <div className="flex gap-4 pt-4">
              <Skeleton className="h-10 w-1/4" />
              <Skeleton className="h-10 w-1/4" />
          </div>
        </div>
      )}

      {error && (
        <div className="px-6 pb-6">
            <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
            </Alert>
        </div>
      )}

      {result && (
        <div className="px-6 pb-6 space-y-6">
          <div className="space-y-2">
            <h3 className="font-headline text-xl flex items-center gap-2"><Lightbulb className="text-primary"/>AI's Reasoning</h3>
            <p className="text-muted-foreground">{result.reasoning}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-headline text-xl flex items-center gap-2"><PartyPopper className="text-primary"/>Suggested Halls</h3>
            <div className="flex flex-wrap gap-3">
              {result.suggestedHalls.map((hall, index) => (
                <div key={index} className="bg-primary/10 text-primary font-semibold rounded-full px-4 py-2">
                  {hall}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
