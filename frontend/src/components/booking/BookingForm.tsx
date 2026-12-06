import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown, ChevronUp, Check, Loader2 } from "lucide-react";
import { API_URL, warmUpApi } from "@/lib/api";

const serviceTypes = [
  "Bridal Makeup",
  "Editorial Makeup",
  "Glam Makeup",
  "Natural/Everyday Look",
  "Special Event",
  "Photoshoot",
  "Birthday Glam",
  "Party Makeup",
];

const policies = [
  {
    title: "Booking Fee",
    content: "A non-refundable booking fee of 50% is required to secure your appointment. The remaining balance is due on the day of service.",
  },
  {
    title: "Cancellation Policy",
    content: "Cancellations must be made at least 48 hours before the scheduled appointment. Cancellations within 48 hours will result in forfeiture of the booking fee.",
  },
  {
    title: "Late Arrival",
    content: "If you arrive more than 15 minutes late, the session will be canceled. Please plan accordingly.",
  },
  {
    title: "No-Show Policy",
    content: "Failure to show up for your appointment without prior notice will result in a full charge and may affect future bookings.",
  },
];

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "",
    date: undefined as Date | undefined,
    time: "",
    location: "studio",
    address: "",
    city: "",
    state: "",
    notes: "",
  });
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    warmUpApi().catch((warmUpError: unknown) => {
      if (isMounted) {
        console.warn("Booking API warm-up failed:", warmUpError);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPolicy) {
      alert("Please accept the booking policy to continue.");
      return;
    }

    if (!formData.date) {
      setError("Please select a date for your appointment.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const submitData = {
        ...formData,
        date: formData.date?.toISOString(),
        policyAccepted: acceptedPolicy,
      };

      const response = await fetch(`${API_URL}/api/booking`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitted(true);
      } else {
        setError(result.message || 'Failed to submit booking request. Please try again.');
      }
    } catch (error) {
      console.error('Booking form submission error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-3xl mx-auto text-center py-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Check size={40} className="text-primary-foreground" />
        </motion.div>
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Booking Request Received!
        </h2>
        <p className="text-foreground text-lg">
          Thank you for booking with Finafusion. We'll contact you shortly to confirm your appointment.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="border border-border rounded-2xl p-8 bg-[#FBF8F2]">
        <div className="space-y-6">
          {/* Full Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label htmlFor="fullName" className="text-foreground text-[15px]">Full Name</Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
              placeholder=""
              required
            />
          </motion.div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="email" className="text-foreground text-[15px]">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                placeholder=""
                required
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="phone" className="text-foreground text-[15px]">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                placeholder=""
                required
              />
            </motion.div>
          </div>

          {/* Service Type */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Label className="text-foreground text-[15px]">Type of Makeup Session</Label>
            <Input
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
              placeholder="e.g., Bridal Makeup, Editorial, Glam..."
              required
            />
          </motion.div>

          {/* Date & Time */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label className="text-foreground text-[15px]">Preferred Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="mt-2 w-full h-11 md:h-14 justify-start text-left font-normal bg-secondary border-border text-foreground"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date ? format(formData.date, "PPP") : "Select a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-card border-border" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => setFormData({ ...formData, date })}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label htmlFor="time" className="text-foreground text-[15px]">Preferred Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                required
              />
            </motion.div>
          </div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Label className="text-foreground text-[15px]">Location</Label>
            <Select
              value={formData.location}
              onValueChange={(value) => setFormData({ ...formData, location: value })}
            >
              <SelectTrigger className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="studio">Studio (Ikota Villa, Lekki)</SelectItem>
                <SelectItem value="client">Client Location</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          {/* Client Location Details */}
          <AnimatePresence>
            {formData.location === "client" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-6 overflow-hidden"
              >
                <div>
                  <Label htmlFor="address" className="text-foreground text-[15px]">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                    placeholder="Street address"
                    required={formData.location === "client"}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="city" className="text-foreground text-[15px]">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                      placeholder="City"
                      required={formData.location === "client"}
                    />
                  </div>
                  <div>
                    <Label htmlFor="state" className="text-foreground text-[15px]">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground"
                      placeholder="State"
                      required={formData.location === "client"}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Label htmlFor="notes" className="text-foreground text-[15px]">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="mt-2 min-h-[80px] md:min-h-[100px] text-[15px] bg-secondary border-border text-foreground"
              placeholder="Any special requests or information..."
            />
          </motion.div>

          {/* Policy Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="border border-border rounded-xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setIsPolicyOpen(!isPolicyOpen)}
              className="w-full flex items-center justify-between p-4 text-foreground hover:bg-secondary transition-colors"
            >
              <span className="font-medium text-[15px]">Booking Agreement</span>
              {isPolicyOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            <AnimatePresence>
              {isPolicyOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 border-t border-border space-y-4">
                    {policies.map((policy, index) => (
                      <motion.div
                        key={policy.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <h4 className="font-semibold text-foreground text-[15px]">{policy.title}</h4>
                        <p className="text-muted-foreground text-[15px] mt-1">{policy.content}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Accept Policy Checkbox */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setAcceptedPolicy(!acceptedPolicy)}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                acceptedPolicy
                  ? "bg-primary border-primary"
                  : "border-border"
              }`}
            >
              {acceptedPolicy && <Check size={16} className="text-primary-foreground" />}
            </button>
            <span className="text-foreground text-[15px]">
              I have read and accept the booking Agreement
            </span>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 border border-red-200 rounded-lg"
            >
              <p className="text-red-800 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              type="submit"
              className="w-full h-14 text-[15px] font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!acceptedPolicy || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Book Appointment"
              )}
            </Button>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
};

export default BookingForm;
