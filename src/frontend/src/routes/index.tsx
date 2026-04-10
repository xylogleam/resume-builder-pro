import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Download,
  FileText,
  Save,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const keyBenefits = [
  {
    icon: Sparkles,
    title: "100+ Pro Templates",
    description:
      "Professional, ready-made layouts designed to impress. Pick your favorite and fill in your data — your polished CV is ready instantly.",
    color: "text-accent",
    bg: "bg-accent/10 group-hover:bg-accent/20",
  },
  {
    icon: FileText,
    title: "Step-by-Step Form",
    description:
      "Guided multi-step form covering personal info, education, work experience, skills, projects, and languages.",
    color: "text-primary",
    bg: "bg-primary/10 group-hover:bg-primary/20",
  },
  {
    icon: Download,
    title: "Instant PDF Export",
    description:
      "Download a polished, print-ready PDF in one click. All your data, perfect formatting — named with your name.",
    color: "text-accent",
    bg: "bg-accent/10 group-hover:bg-accent/20",
  },
];

const templatePreviews = [
  {
    id: "executive_navy",
    name: "Executive Navy",
    style: "Executive",
    primary: "#0a1628",
    secondary: "#c9a84c",
    accentBar: true,
  },
  {
    id: "forest_green",
    name: "Forest Green",
    style: "Professional",
    primary: "#1a4731",
    secondary: "#f9fdf7",
    accentBar: false,
  },
  {
    id: "london_finance",
    name: "London Finance",
    style: "Corporate",
    primary: "#0F172A",
    secondary: "#D97706",
    accentBar: true,
  },
  {
    id: "purple_majestic",
    name: "Purple Majestic",
    style: "Premium",
    primary: "#6B21A8",
    secondary: "#faf5ff",
    accentBar: false,
  },
  {
    id: "graduate_fresh",
    name: "Graduate Fresh",
    style: "Academic",
    primary: "#EAB308",
    secondary: "#fffbeb",
    accentBar: true,
  },
  {
    id: "coral_creative",
    name: "Coral Creative",
    style: "Creative",
    primary: "#F97316",
    secondary: "#fff7f3",
    accentBar: false,
  },
];

const steps = [
  {
    step: "01",
    label: "Fill the Form",
    desc: "Enter your personal details, qualifications, work experience, skills, projects, and languages.",
    color: "text-primary bg-primary/10 border-primary/30",
  },
  {
    step: "02",
    label: "Pick a Template",
    desc: "Browse 100+ professional templates and select one that matches your industry and style.",
    color: "text-accent bg-accent/10 border-accent/30",
  },
  {
    step: "03",
    label: "Download PDF",
    desc: "Export your resume as a beautifully formatted PDF — ready to send to employers.",
    color: "text-primary bg-primary/10 border-primary/30",
  },
];

function TemplateThumbnail({
  primary,
  secondary,
  accentBar,
  name,
}: {
  primary: string;
  secondary: string;
  accentBar: boolean;
  name: string;
}) {
  return (
    <div
      className="w-full h-full rounded-t-md overflow-hidden"
      style={{ background: secondary }}
    >
      {/* Header bar */}
      <div className="h-10 w-full" style={{ background: primary }} />
      {accentBar && (
        <div
          className="h-1 w-full"
          style={{ background: secondary === "#faf5ff" ? "#c9a84c" : primary }}
        />
      )}
      {/* Content lines */}
      <div className="px-3 pt-3 pb-2 space-y-1.5">
        <div
          className="h-2.5 rounded-sm w-3/4"
          style={{ background: primary, opacity: 0.7 }}
        />
        <div
          className="h-1.5 rounded-sm w-1/2"
          style={{ background: primary, opacity: 0.3 }}
        />
        <div
          className="mt-2 h-px w-full"
          style={{ background: primary, opacity: 0.15 }}
        />
        <div
          className="h-1.5 rounded-sm w-full"
          style={{ background: primary, opacity: 0.2 }}
        />
        <div
          className="h-1.5 rounded-sm w-5/6"
          style={{ background: primary, opacity: 0.2 }}
        />
        <div
          className="h-1.5 rounded-sm w-4/6"
          style={{ background: primary, opacity: 0.15 }}
        />
        <div
          className="mt-1 h-px w-full"
          style={{ background: primary, opacity: 0.12 }}
        />
        <div
          className="h-1.5 rounded-sm w-full"
          style={{ background: primary, opacity: 0.18 }}
        />
        <div
          className="h-1.5 rounded-sm w-3/4"
          style={{ background: primary, opacity: 0.14 }}
        />
      </div>
      <span className="sr-only">{name} template preview</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-muted/30 border-b border-border overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <div className="absolute top-8 right-8 w-80 h-80 rounded-full bg-primary" />
          <div className="absolute bottom-8 right-24 w-48 h-48 rounded-full bg-accent" />
        </div>

        <div className="container mx-auto px-4 py-12 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <Badge
                variant="secondary"
                className="mb-5 px-4 py-1.5 text-sm font-medium gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Free Professional Resume Builder
              </Badge>

              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight mb-5">
                Build a Resume That{" "}
                <span className="text-primary">Lands Interviews</span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8">
                Choose from 100+ professional templates, fill in your details,
                and download your perfect CV in minutes — completely free.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/create">
                  <Button
                    size="lg"
                    className="gap-2 shadow-hover transition-smooth w-full sm:w-auto text-base px-8"
                    data-ocid="hero-create-cta"
                  >
                    Start Building <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/templates">
                  <Button
                    size="lg"
                    variant="outline"
                    className="transition-smooth w-full sm:w-auto text-base px-8 border-primary/30 hover:border-primary/60 text-primary hover:bg-primary/5"
                    data-ocid="hero-templates-cta"
                  >
                    Browse Templates
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center justify-center gap-6 mt-8 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  No signup needed
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  100% free
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Instant PDF
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Template Preview Strip */}
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-3">
              Templates
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Pick Your Perfect Style
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              100+ ready-made professional templates — just select, fill, and
              download.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {templatePreviews.map(
              ({ id, name, style, primary, secondary, accentBar }, i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link to="/templates">
                    <Card
                      className="overflow-hidden shadow-card hover:shadow-elevated transition-smooth cursor-pointer group border-border hover:border-primary/40 h-52"
                      data-ocid={`template-preview-${id}`}
                    >
                      <div className="h-40 overflow-hidden">
                        <TemplateThumbnail
                          primary={primary}
                          secondary={secondary}
                          accentBar={accentBar}
                          name={name}
                        />
                      </div>
                      <div className="px-2.5 py-2 border-t border-border bg-card">
                        <p className="font-display font-semibold text-foreground text-xs truncate leading-tight">
                          {name}
                        </p>
                        <span className="inline-block mt-0.5 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-sm">
                          {style}
                        </span>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ),
            )}
          </div>

          <div className="flex justify-center mt-8">
            <Link to="/templates">
              <Button
                variant="outline"
                className="gap-2 transition-smooth border-primary/30 hover:border-primary/60 text-primary hover:bg-primary/5"
                data-ocid="templates-browse-cta"
              >
                View All 100+ Templates <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Benefits — 3 cards */}
      <section className="bg-muted/30 border-y border-border py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-3">
              Why Choose Us
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Everything You Need
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Designed for students and professionals who want results fast.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {keyBenefits.map(
              ({ icon: Icon, title, description, color, bg }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-7 shadow-card hover:shadow-hover transition-smooth h-full group text-center">
                    <div
                      className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mx-auto mb-5 transition-smooth`}
                    >
                      <Icon className={`w-6 h-6 ${color}`} />
                    </div>
                    <h3 className="font-display font-bold text-foreground text-lg mb-2">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {description}
                    </p>
                  </Card>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-3">
              Process
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              3 Steps to Your Perfect CV
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              From blank form to professional PDF in minutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map(({ step, label, desc, color }, i) => (
              <motion.div
                key={step}
                className="flex flex-col items-center text-center gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div
                  className={`w-16 h-16 rounded-full border-2 flex items-center justify-center shadow-card ${color}`}
                >
                  <span className="font-display font-bold text-lg">{step}</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-lg">
                    {label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/create">
              <Button
                size="lg"
                className="gap-2 transition-smooth shadow-hover"
                data-ocid="steps-cta"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Your Dream Job Starts Here
            </h2>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed">
              Join thousands of students and professionals who built their
              perfect resume with Resume Builder Pro. Free, fast, and takes less
              than 20 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/create">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 shadow-elevated transition-smooth"
                  data-ocid="final-cta"
                >
                  Start Building Now <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/templates">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
                  data-ocid="final-templates-cta"
                >
                  Browse Templates
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
