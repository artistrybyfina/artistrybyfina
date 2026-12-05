import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CreditCard, XCircle, Clock, MapPin, Users, Shield } from "lucide-react";

const policies = [
  {
    title: "Deposit And Payment",
    icon: CreditCard,
    bullets: [
      "All payments are strictly cashless.",
      "A non-refundable deposit is required to secure all bookings.",
      "Appointments are not confirmed until payment is received.",
      "Full payment must be completed before service begins.",
      "No refunds and no payment reversals under any circumstances.",
      "Payments are non-transferable and cannot be moved to another date, service, or client.",
    ],
  },
  {
    title: "Cancellation Policy",
    icon: XCircle,
    bullets: [
      "Cancellations must be made at least 48 hours in advance.",
      "Cancellations made less than 48 hours before the appointment will result in loss of deposit.",
      "Same-day cancellations or no-shows will attract full service charges.",
      "Deposits are non-transferable and cannot be applied to another date or client.",
      "Late arrivals resulting in cancellation fall under this policy.",
    ],
  },
  {
    title: "Additional Faces And Groups",
    icon: Users,
    bullets: [
      "All prices cover one face only, unless otherwise stated.",
      "Additional faces attract extra charges and must be declared at the time of booking.",
      "Group bookings require prior arrangement and confirmation.",
      "Full payment for all additional faces must be made in advance.",
      "Undeclared additional faces will not be attended to.",
      "Time extensions will not be provided due to additional faces.",
    ],
  },
  {
    title: "Travel And Location",
    icon: MapPin,
    bullets: [
      "All services are location-based and subject to availability.",
      "Travel fees apply and vary based on distance and location.",
      "Travel fees must be confirmed and paid in advance.",
      "Client must provide a clear, accurate address before the appointment.",
      "Changes in location after confirmation may attract additional charges or result in cancellation.",
      "Parking, access, and security must be provided by the client. Delays caused by access issues will affect service time.",
    ],
  },
  {
    title: "Late Arrival Policy",
    icon: Clock,
    bullets: [
      "Clients must arrive on or before their scheduled appointment time.",
      "A 10-minute grace period may be allowed at our discretion.",
      "Arriving more than 10 minutes late will result in automatic cancellation of the appointment.",
      "No exceptions will be made, as late arrivals disrupt subsequent bookings.",
      "Deposits are strictly non-refundable in cases of late arrival or cancellation.",
      "Full payment may still be required if the appointment cannot be accommodated.",
    ],
  },
  {
    title: "Safety And Hygiene",
    icon: Shield,
    bullets: [
      "Strict hygiene and sanitation practices are observed at all times.",
      "All tools and products are properly sanitized before and after each client.",
      "Clients with contagious skin conditions must disclose prior to booking.",
      "The artist reserves the right to refuse service if hygiene or safety standards are compromised.",
      "Clients must ensure a clean, well-lit, and safe environment for service.",
      "No liability is accepted for reactions arising from undisclosed skin conditions or allergies.",
    ],
  },
];

const BookingPolicy = () => {
  return (
    <section className="mb-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h2 className="text-[17px] md:text-3xl font-bold text-foreground">Booking Policy</h2>
          <p className="text-muted-foreground mt-2 md:text-[15px] text-[14px]">
            Please review before submitting your appointment request.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {policies.map((policy, index) => (
          <motion.div
            key={policy.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="bg-[#FBF8F2] text-foreground rounded-2xl h-full">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#EFE7DA] flex items-center justify-center">
                    {policy.icon && <policy.icon size={20} className="text-foreground" />}
                  </div>
                  <CardTitle className="md:text-xl text-[16px] text-foreground">{policy.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  {policy.bullets.map((b) => (
                    <li key={b} className="md:text-[15px] text-[14px] text-foreground">{b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
};

export default BookingPolicy;
