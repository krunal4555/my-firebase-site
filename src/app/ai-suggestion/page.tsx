import AiSuggestionClient from "@/components/AiSuggestionClient";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function AiSuggestionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
            <Card className="shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                        <Bot className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-3xl mt-2">GMC AI Assistant</CardTitle>
                    <CardDescription className="text-base">
                        Have questions about GMC services? Ask our AI assistant for help.
                    </CardDescription>
                </CardHeader>
                <AiSuggestionClient />
            </Card>
        </div>
    </div>
  );
}
