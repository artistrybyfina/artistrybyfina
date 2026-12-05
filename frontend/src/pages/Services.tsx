import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const servicesData = {
  bridal: [
    {
      title: "Bridal Glam Package",
      subtitle: "Complete bridal experience for your special day",
      price: "",
      isPopular: true,
      features: [
        "Pre-wedding consultation & trial",
        "Wedding day makeup",
        
        "Home service available and attract travel fees"
      ]
    },
    {
      title: "Traditional Bride",
      subtitle: "Beautiful traditional wedding look",
      price: "",
      features: [
        "Cultural-inspired makeup",
        "Flawless base application",
        "Bold eyes & perfect brows",
        "Long-lasting lip color",
        "Home service available and attract travel fees"
      ]
    },
    {
      title: "White Wedding",
      subtitle: "Elegant look for your church ceremony",
      price: "",
      features: [
        "Soft glam or full glam option",
        "HD makeup application",
        "Touch-up kit",
        "Home service available and attract travel fees"
      ]
    },
    {
      title: "Bridesmaids Makeup",
      subtitle: "Per person bridesmaid makeup",
      price: "",
      features: [
        "Coordinated bridal party look",
        "Quality products used",
        "Group discount available",
        "Home service available and attract travel fees"
      ]
    }
  ],
  events: [
    {
      title: "Birthday Glam (Studio)",
      subtitle: "Make your birthday unforgettable",
      price: "₦50,000",
      features: [
        "Full glam makeup",
        "Customized to your style",
        "Home service available and attract travel fees",
       
      ]
    },
    {
      title: "Party Makeup (Studio)",
      subtitle: "Perfect for any celebration",
      price: "₦50,000",
      features: [
        "Glam or soft glam option",
        "Quality products",
        "1hour-30mins hour service",
        
      ]
    },
    {
      title: "Graduation Glam (Studio)",
      subtitle: "Celebrate your achievement in style",
      price: "₦50,000",
      features: [
        "Photo-ready makeup",
        "Natural or glam option",
        
        
      ]
    },
    {
      title: "Neutral / Casual Glam (Studio)",
      subtitle: "Camera-ready luxury look",
      price: "₦50,000",
      features: [
        "Premium HD makeup",
        "Minimal Contouring & highlighting",
       
        
      ]
    }
  ],
  editorial: [
    {
      title: "Photoshoot Makeup (Studio)",
      subtitle: "Studio or outdoor shoot ready",
      price: "₦100,000",
      features: [
        "HD camera-ready makeup",
        "Multiple look changes",
        "Touch-ups during shoot",
        
      ]
    },
    {
      title: "Fashion Editorial (Studio)",
      subtitle: "High fashion magazine-ready looks",
      price: "₦150,000",
      isPopular: true,
      features: [
        "Creative/artistic makeup",
        "Multiple looks included",
      
        "Premium products",
        
      ]
    },
    {
      title: "Commercial Shoot (Studio)",
      subtitle: "Brand campaigns & advertisements",
      price: "TBD",
      features: [
        "Brand-aligned looks",
        "Full day rate",
        "Multiple models available",
        "Professional kit",
       
      ]
    }
  ]
};

const Services = () => {
  const [activeTab, setActiveTab] = useState<'bridal' | 'events' | 'editorial'>('bridal');

  const tabs = [
    { key: 'bridal', label: 'Bridal' },
    { key: 'events', label: 'Events' },
    { key: 'editorial', label: 'Editorial' }
  ];

  return (
    <Layout>
      <div className="min-h-screen pt-10 pb-20">
        <div className="md:max-w-7xl max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-xl md:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h1>
            <p className="text-muted-foreground text-[15px] md:text-lg">
              Professional makeup services tailored to your needs
            </p>
          </motion.div>

          {/* Tab Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-12"
          >
            <div className="flex gap-2 p-1 rounded-full border border-border bg-background">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`px-6 py-3 text-[15px] rounded-full transition-all duration-300 ${
                    activeTab === tab.key
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesData[activeTab].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className={`py-6 bg-[#FBF8F2] text-foreground relative h-full ${
                  service.isPopular ? 'border-primary border-2' : ''
                }`}>
                  {service.isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                        Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl text-foreground mb-2">
                      {service.title}
                    </CardTitle>
                    <p className="text-muted-foreground text-[15px] mb-4">
                      {service.subtitle}
                    </p>
                    <div className="text-3xl font-bold text-foreground">
                      {service.price}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-[15px] text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Important Information Section */}
          
        </div>
      </div>
    </Layout>
  );
};

export default Services;