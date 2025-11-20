"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePaystackPayment } from "react-paystack";

interface PaystackButtonWrapperProps {
  fullName: string;
  email: string;
  phone: string;
  onSuccess: (reference: any) => void;
  onClose: () => void;
}

export default function PaystackButtonWrapper({
  fullName,
  email,
  phone,
  onSuccess,
  onClose,
}: PaystackButtonWrapperProps) {
  const { toast } = useToast();
  const [processing, setProcessing] = useState(false);
  const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
  const envAmount = parseInt(process.env.NEXT_PUBLIC_PAYSTACK_AMOUNT || "", 10);
  const amount = Number.isFinite(envAmount) ? envAmount : 2000;
  const currency = process.env.NEXT_PUBLIC_PAYSTACK_CURRENCY || "GHS";

  type PaystackReference = { reference: string; status?: string; message?: string } & Record<string, unknown>;

  const config = useMemo(
    () => ({
      reference: `${Date.now()}`,
      email,
      amount,
      publicKey: publicKey as string,
      metadata: {
        custom_fields: [
          { display_name: "Full Name", variable_name: "full_name", value: fullName },
          { display_name: "Phone", variable_name: "phone", value: phone },
        ],
      },
      currency,
      channels: ["mobile_money", "card"],
    }),
    [email, amount, publicKey, fullName, phone, currency]
  );

  const initializePayment = usePaystackPayment(config);

  const handlePayment = () => {
    if (!fullName || !phone || !email) {
      toast({ title: "Missing details", description: "Enter full name, email and phone" });
      return;
    }
    if (!publicKey) {
      toast({ title: "Configuration error", description: "Missing Paystack public key" });
      return;
    }
    setProcessing(true);
    initializePayment({
      onSuccess: async (reference: PaystackReference) => {
        try {
          const res = await fetch("/api/paystack/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reference: reference?.reference, fullName, phone }),
          });
          const data = await res.json();
          if (data?.success) {
            toast({ title: "PIN issued", description: `Your PIN: ${data.pin}` });
            onSuccess({ ...reference, pin: data.pin });
          } else {
            toast({ title: "Verification failed", description: data?.message || "Try again later" });
          }
        } catch {
          toast({ title: "Network error", description: "Unable to verify payment" });
        } finally {
          setProcessing(false);
        }
      },
      onClose: () => {
        setProcessing(false);
        onClose();
      },
    });
  };

  const displayAmount = (amount / 100).toFixed(2);

  return (
    <Button onClick={handlePayment} className="w-full" disabled={processing || !fullName || !phone || !email}>
      <CreditCard className="mr-2 h-4 w-4" />
      {processing ? "Processing..." : `Proceed to Payment (${currency} ${displayAmount})`}
    </Button>
  );
}
