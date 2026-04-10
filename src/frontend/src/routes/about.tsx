import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  Clock,
  Heart,
  Mail,
  MapPin,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "Empower every job seeker — from fresh graduates to seasoned professionals — to present their best self with polished, ATS-optimized resumes.",
  },
  {
    icon: Users,
    title: "Who We Are",
    desc: "AS Co Limited is a Pakistani tech team passionate about building tools that simplify career development. We combine design excellence with practical utility.",
  },
  {
    icon: Award,
    title: "Quality First",
    desc: "Every template and feature is designed to meet modern HR and ATS standards. We don't ship until it's truly professional-grade.",
  },
];

const principles = [
  {
    icon: Heart,
    title: "User-Centered Design",
    desc: "Every decision starts with the user's needs. We build what helps, not what looks impressive.",
  },
  {
    icon: Shield,
    title: "Privacy & Trust",
    desc: "Your data stays yours. We never sell, share, or misuse your personal information.",
  },
  {
    icon: Clock,
    title: "Constant Improvement",
    desc: "We listen to feedback and ship updates regularly. The product gets better every week.",
  },
];

const stats = [
  { value: "10,000+", label: "Resumes Created" },
  { value: "3", label: "Professional Templates" },
  { value: "100%", label: "Free to Use" },
  { value: "Pakistan", label: "Proudly Built In" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-muted/30 border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="secondary"
              className="mb-4 px-3 py-1 text-xs font-medium"
            >
              About Us
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight">
              About <span className="text-accent">AS Co Limited</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              We're building the best resume creation experience for
              professionals and fresh graduates across Pakistan and beyond. Our
              tools are designed to be intuitive, fast, and professionally
              crafted to help you get hired.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {stats.map(({ value, label }, i) => (
              <div key={label} className="text-center">
                <motion.p
                  className="font-display text-2xl sm:text-3xl font-bold text-primary"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  {value}
                </motion.p>
                <p className="text-sm text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-3">
              Our Foundation
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              What Drives Us
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 shadow-card hover:shadow-hover transition-smooth h-full group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mb-5 transition-smooth">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-muted/30 border-y border-border py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-3">
              Principles
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              How We Work
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {principles.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="flex flex-col items-center text-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-base">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="outline" className="mb-4">
                Company
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-6">
                AS Co Limited
              </h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
                <p>
                  Founded with a clear mission: make professional resume
                  creation accessible to everyone in Pakistan and beyond. We saw
                  too many talented professionals lose opportunities simply
                  because they didn't know how to present themselves on paper.
                </p>
                <p>
                  Resume Builder Pro is our answer — a tool that combines
                  beautiful design with practical functionality. Whether you're
                  a fresh graduate applying for your first job or an experienced
                  professional pivoting careers, our platform helps you create a
                  compelling resume in minutes, not hours.
                </p>
                <p>
                  We believe that your resume should reflect your potential, not
                  your design skills. That's why we handle the formatting,
                  layout, and aesthetics so you can focus on what matters: your
                  story.
                </p>
              </div>

              <Separator className="my-8" />

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>Pakistan — building tools for global opportunities</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-muted/30 border-t border-border py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Card className="p-8 md:p-12 shadow-elevated text-center">
              <Badge variant="outline" className="mb-4">
                Contact
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Have questions, suggestions, or need help with your resume? We'd
                love to hear from you. Reach out via email or WhatsApp — we
                respond within 24 hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:xylogleam@gmail.com">
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 transition-smooth w-full sm:w-auto"
                    data-ocid="about-email-cta"
                  >
                    <Mail className="w-4 h-4" />
                    xylogleam@gmail.com
                  </Button>
                </a>
                <a
                  href="https://wa.me/923167546414"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className="gap-2 bg-green-600 hover:bg-green-700 text-white transition-smooth w-full sm:w-auto"
                    data-ocid="about-whatsapp-cta"
                  >
                    <SiWhatsapp className="w-4 h-4" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>

              <Separator className="my-8" />

              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  AS Co Limited
                </span>{" "}
                — Empowering careers, one resume at a time.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
