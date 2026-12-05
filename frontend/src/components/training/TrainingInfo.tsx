import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const trainingCourses = [
  {
    title: "Beginner Masterclass (Studio)",
    subtitle: "4-week intensive for beginners",
    price: "₦200,000",
    features: [
      "Skin prep & base application",
      "Eye makeup techniques",
      "Brow shaping",
      "Lip techniques",
      "Eye shadow techniques",
      "Light set-up",
      "Video Editing",
      "Practice sessions",
      "Certificate included"
    ],
    popular: false
  },
  {
    title: "Advanced Glam Course (Studio)",
    subtitle: "1-week professional development",
    price: "₦150,000",
    features: [
      "3 Days of intensive training",
      "Advanced techniques",
      "Editorial & creative looks",
      "Perfect Skin Prep for all skin types",
      "Video Editing",
      "Light set-up",
      "Product recommendations",
      "Certificate included"
    ],
    popular: true
  },
  {
    title: "One-on-One Session",
    subtitle: "Personal makeup lesson",
    price: "Contact for pricing",
    features: [
      "Customized to your needs",
      "Learn self-application",
      "Product recommendations",
      "2-3 hour session"
    ],
    popular: false
  }
];

const TrainingInfo = () => {
  return (
    <div className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-4xl font-bold text-foreground mb-4">
          Our Courses
        </h2>
        <p className="text-muted-foreground md:text-lg text-[15px]">
          Choose the perfect course for your skill level and goals
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {trainingCourses.map((course, index) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative border rounded-2xl p-6 bg-card transition-colors ${
              course.popular ? 'border-primary shadow-lg' : 'border-border hover:border-primary/50'
            }`}
          >
            {course.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  ✨ Popular
                </span>
              </div>
            )}
            
            <div className="mb-6">
              <h3 className="md:text-xl text-[17px] font-bold text-foreground mb-2">{course.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{course.subtitle}</p>
              <div className="md:text-2xl text-[22px] font-bold text-foreground">{course.price}</div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {course.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-3">
                  <Check size={16} className="text-primary mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            
           
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TrainingInfo;
