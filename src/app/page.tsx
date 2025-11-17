import Hero from '@/components/home/Hero';
import CheckResultForm from '@/components/home/CheckResultForm';
import Instructions from '@/components/home/Instructions';
import Faq from '@/components/home/Faq';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BuyPinButton from '@/components/home/BuyPinButton';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Hero />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        <div className="lg:col-span-2 space-y-12">
          <Instructions />
          <Faq />
        </div>
        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Check Result</CardTitle>
            </CardHeader>
            <CardContent>
              <CheckResultForm />
            </CardContent>
          </Card>
          <BuyPinButton />
        </div>
      </div>
    </div>
  );
}
