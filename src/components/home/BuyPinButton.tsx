"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import dynamic from "next/dynamic";
const PaystackButtonWrapper = dynamic(() => import("./PaystackButtonWrapper"), { ssr: false });

export default function BuyPinButton() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const onSuccess = (reference: any) => {
    console.log(reference);
    // Here you would typically make a call to your backend to verify the transaction
    // and issue the result checker PIN.
  };

  const onClose = () => {
    console.log("closed");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full" variant="outline">
          <ShoppingCart className="mr-2 h-5 w-5" />
          Buy Result Checker PIN
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Purchase PIN</DialogTitle>
          <DialogDescription>
            Fill in your name and phone number below to purchase a result checker PIN.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Full Name
            </Label>
            <Input
              id="name"
              placeholder="John Doe"
              className="col-span-3"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              className="col-span-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              Phone
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 234 567 890"
              className="col-span-3"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="^[+]?\d[\d\s-]{6,}$"
            />
          </div>
        </div>
        <DialogFooter>
          <PaystackButtonWrapper
            fullName={fullName}
            email={email}
            phone={phone}
            onSuccess={onSuccess}
            onClose={onClose}
            
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
