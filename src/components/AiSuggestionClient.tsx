"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { gmcChatbot } from "@/ai/flows/gmc-chatbot";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const chatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type ChatFormValues = z.infer<typeof chatSchema>;

interface Message {
  role: "user" | "bot";
  text: string;
}

export default function AiSuggestionClient() {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: "",
    },
  });

  const onSubmit = async (data: ChatFormValues) => {
    setLoading(true);
    setError(null);

    const userMessage: Message = { role: "user", text: data.message };
    setMessages(prev => [...prev, userMessage]);
    form.reset();

    try {
      const res = await gmcChatbot(data.message);
      const botMessage: Message = { role: "bot", text: res };
      setMessages(prev => [...prev, botMessage]);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
      console.error(e);
      const errorMessage: Message = { role: "bot", text: "Sorry, I couldn't process that. Please try again."};
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CardContent>
        <ScrollArea className="h-96 w-full pr-4">
            <div className="space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={cn("flex items-start gap-3", msg.role === 'user' ? 'justify-end' : '')}>
                        {msg.role === 'bot' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn("p-3 rounded-lg max-w-sm", msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                            <p className="text-sm">{msg.text}</p>
                        </div>
                         {msg.role === 'user' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback><User /></AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
                 {loading && (
                    <div className="flex items-start gap-3">
                         <Avatar className="w-8 h-8">
                            <AvatarFallback><Bot /></AvatarFallback>
                        </Avatar>
                        <div className="p-3 rounded-lg bg-muted">
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-foreground rounded-full animate-pulse"></span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
      </CardContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardFooter className="gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Ask about GMC services..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} size="icon">
              <Send />
            </Button>
          </CardFooter>
        </form>
      </Form>
    </>
  );
}
