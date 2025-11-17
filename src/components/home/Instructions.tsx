import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ShoppingCart } from "lucide-react";

export default function Instructions() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="text-primary" />
              How to Purchase a PIN
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Click on the "Buy Result Checker PIN" button.</li>
              <li>Fill in your name, phone number, and email address.</li>
              <li>Proceed to make payment using our secure gateway.</li>
              <li>Your PIN will be sent to your phone and email.</li>
            </ol>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="text-accent" />
              How to Check Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Enter your unique Student ID in the designated field.</li>
              <li>Enter the PIN from your result checker card.</li>
              <li>Click the "Check Result" button.</li>
              <li>Your result will be displayed on the dashboard.</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
