import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import image1 from "../../assets/image/image5.jpg";
import image2 from "../../assets/image/image2.jpg";
import image3 from "../../assets/image/image4.jpg";

const testimonials = [
  {
    name: "Ada",
    initials: "AL",
    avatarUrl: image1,
    text: "I had an amazing experience with this makeup artist! The attention to detail, professionalism, and skill were outstanding. My makeup looked flawless, lasted all day, and photographed beautifully. I felt confident and truly taken care of. Highly recommend!",
  },
  {
    name: "Grace",
    initials: "GH",
    avatarUrl: image2,
    text: "Absolutely loved my makeup! She really listened to what I wanted and brought it to life even better than I imagined. The look was stunning, lightweight, and perfect for my skin tone. I received so many compliments—can’t wait to book again!",
  },
  {
    name: "Kate",
    initials: "KJ",
    avatarUrl: image3,
    text: "Hands down one of the best makeup artists I’ve worked with! Talented, patient, and so creative. My makeup was flawless and made me feel beautiful and confident. 10/10 recommend! words cannot express how happy I am with the results.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-[#FBF8F2]">
      <div className="max-w-5xl md:max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">Testimonials</h2>
          <p className="text-[15px] text-muted-foreground mt-2">
            What our clients say about their Finafusion experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              <Card className="bg-white text-foreground border rounded-2xl py-5">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={25} className="text-primary" fill="currentColor" stroke="none" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-[15px] md:text-[17px] text-foreground mb-4">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-16 h-16 object-cover rounded-full">
                      <AvatarImage src={t.avatarUrl} alt={t.name} />
                      <AvatarFallback>{t.initials}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-[15px] font-semibold text-foreground">
                      {t.name}
                    </CardTitle>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
