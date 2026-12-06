import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { ChevronDown, ChevronUp, Check, Loader2 } from "lucide-react";
import { API_URL, warmUpApi } from "@/lib/api";

const trainingPrograms = [
  "Foundation & Skin Prep",
  "Bridal Makeup Mastery",
  "Editorial & Event",
  "Glam looks",
  "Speed Makeup Techniques",
  "Complete Masterclass (All Programs)",
];

const policies = [
  {
    title: "Registration Fee",
    content: "A non-refundable registration fee of 30% is required to secure your spot. The remaining balance is due before the first class.",
  },
  {
    title: "Cancellation Policy",
    content: "Cancellations must be made at least 7 days before the training starts. Cancellations within 7 days will result in forfeiture of the registration fee.",
  },
  {
    title: "Materials",
    content: "All training materials and practice kits are included in the course fee. Students must bring their own brushes.",
  },
  {
    title: "Certification",
    content: "Upon successful completion of the program, students will receive a Finafusion certification.",
  },
];

const TrainingForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "",
    experience: "",
    message: "",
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
        console.warn("Training API warm-up failed:", warmUpError);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedPolicy) {
      alert("Please accept the training policy to continue.");
      return;
    }

    if (!formData.program || !formData.experience) {
      setError("Please select a training program and experience level.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/training`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, policyAccepted: acceptedPolicy }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitted(true);
      } else {
        setError(result.message || 'Failed to submit training registration. Please try again.');
      }
    } catch (error) {
      console.error('Training form submission error:', error);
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
          Registration Received!
        </h2>
        <p className="text-foreground text-lg">
          Thank you for registering for training with Finafusion. We'll contact you shortly with more details.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-xl font-bold text-foreground mb-8 text-center">
        Register for Training
      </h2>
      
      <form onSubmit={handleSubmit} className="border border-border rounded-2xl p-8 bg-card">
        <div className="space-y-6">
          {/* Full Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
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
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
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
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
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

          {/* Program Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Label className="text-foreground text-[15px]">Training Program</Label>
            <Select
              value={formData.program}
              onValueChange={(value) => setFormData({ ...formData, program: value })}
            >
              <SelectTrigger aria-required="true" className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground">
                <SelectValue placeholder="Select a program" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {trainingPrograms.map((program) => (
                  <SelectItem key={program} value={program}>
                    {program}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>

          {/* Experience Level */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Label className="text-foreground text-[15px]">Experience Level</Label>
            <Select
              value={formData.experience}
              onValueChange={(value) => setFormData({ ...formData, experience: value })}
            >
              <SelectTrigger aria-required="true" className="mt-2 h-11 md:h-14 text-[15px] bg-secondary border-border text-foreground">
                <SelectValue placeholder="Select your experience level" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="beginner">Beginner - No experience</SelectItem>
                <SelectItem value="intermediate">Advanced Glam Course - Some experience</SelectItem>
                <SelectItem value="advanced">One-on-One Session</SelectItem>
              </SelectContent>
            </Select>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <Label htmlFor="message" className="text-foreground text-[15px]">Additional Information (Optional)</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="mt-2 min-h-[80px] md:min-h-[100px] text-[15px] bg-secondary border-border text-foreground"
              placeholder="Tell us about your goals or any questions..."
            />
          </motion.div>

          {/* Policy Dropdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="border border-border rounded-xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setIsPolicyOpen(!isPolicyOpen)}
              className="w-full flex items-center justify-between p-4 text-foreground hover:bg-secondary transition-colors"
            >
              <span className="font-medium text-[15px]">Training Agrrement</span>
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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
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
              I have read and accept the training Agreement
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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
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
                "Register for Training"
              )}
            </Button>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
};

export default TrainingForm;
