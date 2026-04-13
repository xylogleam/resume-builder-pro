import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Check, Download, RefreshCw, Star } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { DownloadButton } from "../components/DownloadPanel";
import FontSelector from "../components/FontSelector";
import FormStep1ProfilePicture from "../components/FormStep1ProfilePicture";
import FormStep2PersonalDetails from "../components/FormStep2PersonalDetails";
import FormStep3Qualifications from "../components/FormStep3Qualifications";
import FormStep4WorkExperience from "../components/FormStep4WorkExperience";
import FormStep5Skills from "../components/FormStep5Skills";
import FormStep6Projects from "../components/FormStep6Projects";
import FormStep7Languages from "../components/FormStep7Languages";
import FormStepAboutMe from "../components/FormStepAboutMe";
import FormStepReferences from "../components/FormStepReferences";
import MultiStepForm from "../components/MultiStepForm";
import SectionOrderPanel from "../components/SectionOrderPanel";
import { useAutoSave } from "../hooks/useAutoSave";
import { useResumeStore } from "../store/resumeStore";
import type { PersonalDetails, TemplateId } from "../types/resume";

// ── Step definitions (13 total: 0-12) ────────────────────────────────────────
const STEPS = [
  { label: "Profile Picture", shortLabel: "Photo" },
  { label: "Personal Details", shortLabel: "Details" },
  { label: "About Me", shortLabel: "About" },
  { label: "Qualifications", shortLabel: "Quals" },
  { label: "Work Experience", shortLabel: "Work" },
  { label: "Skills", shortLabel: "Skills" },
  { label: "Projects", shortLabel: "Projects" },
  { label: "Languages", shortLabel: "Langs" },
  { label: "References", shortLabel: "Refs" },
  { label: "Section Order", shortLabel: "Order" },
  { label: "Choose Template", shortLabel: "Template" },
  { label: "Text Style", shortLabel: "Style" },
  { label: "Download CV", shortLabel: "Download" },
];

// ── All 122 templates (matching /templates route) ────────────────────────────
type FilterCategory =
  | "All"
  | "Modern"
  | "Executive"
  | "Creative"
  | "Academic"
  | "Minimal"
  | "Signature"
  | "Professional";

const filterCategories: FilterCategory[] = [
  "All",
  "Signature",
  "Professional",
  "Modern",
  "Executive",
  "Creative",
  "Academic",
  "Minimal",
];

const TEMPLATES: {
  id: TemplateId;
  name: string;
  tagline: string;
  badge: string | null;
  colors: string[];
  category: FilterCategory;
}[] = [
  // Signature
  {
    id: "blue_wave_signature",
    name: "Blue Wave Signature",
    tagline: "Professional · Modern · Signature",
    badge: "Signature ✨",
    colors: ["#1565C0", "#E8F4FD"],
    category: "Signature",
  },
  {
    id: "dark_yellow_signature",
    name: "Dark Gold Signature",
    tagline: "Executive · Premium · Signature",
    badge: "Signature ✨",
    colors: ["#1A1A1A", "#FFD700"],
    category: "Signature",
  },
  {
    id: "navy_twocol_signature",
    name: "Navy Two-Column Signature",
    tagline: "Corporate · Navy · Signature",
    badge: "Signature ✨",
    colors: ["#1B2A4A", "#4A90D9"],
    category: "Signature",
  },
  // Minimal
  {
    id: "classic",
    name: "Classic Elegant",
    tagline: "Corporate · Traditional",
    badge: "Most Popular",
    colors: ["#333", "#666"],
    category: "Minimal",
  },
  {
    id: "minimal",
    name: "Minimal Clean",
    tagline: "Academic · Executive",
    badge: null,
    colors: ["#222", "#ddd"],
    category: "Minimal",
  },
  {
    id: "sage_professional",
    name: "Sage Professional",
    tagline: "Education · NGO",
    badge: null,
    colors: ["#4a7c59", "#f7faf7"],
    category: "Minimal",
  },
  {
    id: "stone_gray",
    name: "Stone Gray",
    tagline: "Engineering · Manufacturing",
    badge: null,
    colors: ["#44827f", "#1c2b2b"],
    category: "Minimal",
  },
  {
    id: "green_minimal",
    name: "Green Minimal",
    tagline: "Sustainability · Tech",
    badge: null,
    colors: ["#15803d", "#052e16"],
    category: "Minimal",
  },
  {
    id: "steel_blue",
    name: "Steel Blue",
    tagline: "Military · Aviation",
    badge: null,
    colors: ["#4682b4", "#f5f8fc"],
    category: "Minimal",
  },
  {
    id: "lavender_clean",
    name: "Lavender Clean",
    tagline: "Counseling · Psychology",
    badge: null,
    colors: ["#7c3aed", "#f5f3ff"],
    category: "Minimal",
  },
  {
    id: "sea_green_clean",
    name: "Sea Green Clean",
    tagline: "Marine Biology · Science",
    badge: null,
    colors: ["#047857", "#022c22"],
    category: "Minimal",
  },
  {
    id: "graphite_modern",
    name: "Graphite Modern",
    tagline: "Civil Eng · Architecture",
    badge: null,
    colors: ["#404040", "#f9fafb"],
    category: "Minimal",
  },
  {
    id: "mint_fresh",
    name: "Mint Fresh",
    tagline: "Healthcare · Wellness · Tech",
    badge: null,
    colors: ["#10B981", "#ecfdf5"],
    category: "Minimal",
  },
  {
    id: "medical_pro",
    name: "Medical Pro",
    tagline: "Healthcare · Medical",
    badge: "New",
    colors: ["#0EA5E9", "#f0f9ff"],
    category: "Minimal",
  },
  {
    id: "ultra_minimal",
    name: "Ultra Minimal",
    tagline: "Senior Exec · Academic",
    badge: "New ✨",
    colors: ["#111827", "#F9FAFB"],
    category: "Minimal",
  },
  // Modern
  {
    id: "modern",
    name: "Modern Minimalist",
    tagline: "Tech · Design · Creative",
    badge: "Trending",
    colors: ["#1e3a5f", "#0d9488"],
    category: "Modern",
  },
  {
    id: "forest_green",
    name: "Forest Green",
    tagline: "Environmental · Natural",
    badge: null,
    colors: ["#1a4731", "#f9fdf7"],
    category: "Modern",
  },
  {
    id: "slate_modern",
    name: "Slate Modern",
    tagline: "Tech · Startups",
    badge: "Dark Mode",
    colors: ["#0f172a", "#3d8ef0"],
    category: "Modern",
  },
  {
    id: "carbon_dark",
    name: "Carbon Dark",
    tagline: "Dev · Engineering",
    badge: "Dark Mode",
    colors: ["#0d1117", "#22d3ee"],
    category: "Modern",
  },
  {
    id: "cobalt_blue",
    name: "Cobalt Blue",
    tagline: "Sales · Business",
    badge: null,
    colors: ["#0047ab", "#ff6600"],
    category: "Modern",
  },
  {
    id: "indigo_modern",
    name: "Indigo Modern",
    tagline: "Product · UX",
    badge: null,
    colors: ["#4338ca", "#fb923c"],
    category: "Modern",
  },
  {
    id: "violet_corporate",
    name: "Violet Corporate",
    tagline: "Tech · Innovation",
    badge: null,
    colors: ["#5b21b6", "#8b5cf6"],
    category: "Modern",
  },
  {
    id: "ocean_blue",
    name: "Ocean Blue",
    tagline: "Marine · Travel",
    badge: null,
    colors: ["#0c2340", "#0369a1"],
    category: "Modern",
  },
  {
    id: "charcoal_modern",
    name: "Charcoal Modern",
    tagline: "Creative · Freelance",
    badge: null,
    colors: ["#111827", "#fde047"],
    category: "Modern",
  },
  {
    id: "navy_timeline",
    name: "Navy Timeline",
    tagline: "Project Mgmt · Operations",
    badge: null,
    colors: ["#1e3a6e", "#7aa2d4"],
    category: "Modern",
  },
  {
    id: "plum_sidebar",
    name: "Plum Sidebar",
    tagline: "HR · Recruitment",
    badge: null,
    colors: ["#4c1d95", "#6d28d9"],
    category: "Modern",
  },
  {
    id: "dark_teal_card",
    name: "Dark Teal Card",
    tagline: "Healthcare · Wellness",
    badge: null,
    colors: ["#042f2e", "#0d9488"],
    category: "Modern",
  },
  {
    id: "slate_timeline",
    name: "Slate Timeline",
    tagline: "Research · Analytics",
    badge: null,
    colors: ["#475569", "#1e293b"],
    category: "Modern",
  },
  {
    id: "cyan_tech",
    name: "Cyan Tech",
    tagline: "Cybersecurity · IT",
    badge: "Dark Mode",
    colors: ["#0a1929", "#06b6d4"],
    category: "Modern",
  },
  {
    id: "pine_green",
    name: "Pine Green",
    tagline: "Forestry · Environment",
    badge: null,
    colors: ["#14532d", "#f0fdf4"],
    category: "Modern",
  },
  {
    id: "navy_split",
    name: "Navy Split",
    tagline: "Consulting · Strategy",
    badge: null,
    colors: ["#0a1628", "#1e3a6e"],
    category: "Modern",
  },
  {
    id: "charcoal_card",
    name: "Charcoal Card",
    tagline: "IT · Systems Admin",
    badge: "Dark Mode",
    colors: ["#111827", "#1f2937"],
    category: "Modern",
  },
  {
    id: "electric_blue",
    name: "Electric Blue",
    tagline: "Software · Cloud",
    badge: null,
    colors: ["#1e3a8a", "#2563eb"],
    category: "Modern",
  },
  {
    id: "forest_sidebar",
    name: "Forest Sidebar",
    tagline: "Botany · Nature",
    badge: null,
    colors: ["#14532d", "#4ade80"],
    category: "Modern",
  },
  {
    id: "deep_ocean",
    name: "Deep Ocean",
    tagline: "Marine · Science · Research",
    badge: null,
    colors: ["#0C2340", "#06B6D4"],
    category: "Modern",
  },
  {
    id: "azure_clean",
    name: "Azure Clean",
    tagline: "Tech · Corporate · Modern",
    badge: null,
    colors: ["#0284C7", "#f0f9ff"],
    category: "Modern",
  },
  {
    id: "berlin_modern",
    name: "Berlin Modern",
    tagline: "Corporate · European",
    badge: "New",
    colors: ["#374151", "#f9fafb"],
    category: "Modern",
  },
  {
    id: "tokyo_tech",
    name: "Tokyo Tech",
    tagline: "Tech · Engineering",
    badge: "New",
    colors: ["#111827", "#DC2626"],
    category: "Modern",
  },
  {
    id: "silicon_valley",
    name: "Silicon Valley",
    tagline: "Software · Startups",
    badge: "New",
    colors: ["#2563EB", "#eff6ff"],
    category: "Modern",
  },
  {
    id: "engineer_blueprint",
    name: "Engineer Blueprint",
    tagline: "Civil · Mechanical Eng",
    badge: "New",
    colors: ["#1e3a8a", "#F3F4F6"],
    category: "Modern",
  },
  {
    id: "azure_timeline",
    name: "Azure Timeline",
    tagline: "Tech · Project Managers",
    badge: "New ✨",
    colors: ["#0284C7", "#F0F9FF"],
    category: "Modern",
  },
  {
    id: "tech_startup",
    name: "Tech Startup",
    tagline: "Software · Startups · IT",
    badge: "New ✨",
    colors: ["#1E40AF", "#DBEAFE"],
    category: "Modern",
  },
  {
    id: "teal_professional",
    name: "Teal Professional",
    tagline: "Healthcare · Corporate",
    badge: "New ✨",
    colors: ["#0F766E", "#f0fdfa"],
    category: "Modern",
  },
  {
    id: "ocean_blue_modern",
    name: "Ocean Blue Modern",
    tagline: "Tech · Navy · Modern",
    badge: "New ✨",
    colors: ["#1E3A5F", "#ffffff"],
    category: "Modern",
  },
  {
    id: "mint_fresh_new",
    name: "Mint Fresh Pro",
    tagline: "Tech · Creative · Modern",
    badge: "New ✨",
    colors: ["#10B981", "#ecfdf5"],
    category: "Modern",
  },
  {
    id: "indigo_modern_new",
    name: "Indigo Sidebar Pro",
    tagline: "Product · UX · Creative",
    badge: "New ✨",
    colors: ["#4338CA", "#eef2ff"],
    category: "Modern",
  },
  {
    id: "two_pane_modern",
    name: "Two Pane Modern",
    tagline: "Tech · Business",
    badge: "New ✨",
    colors: ["#4338CA", "#312E81"],
    category: "Modern",
  },
  {
    id: "peacock_blue",
    name: "Peacock Blue",
    tagline: "Corporate · Professional",
    badge: "New ✨",
    colors: ["#0369A1", "#075985"],
    category: "Modern",
  },
  // Executive
  {
    id: "executive_navy",
    name: "Executive Navy",
    tagline: "Executive · Leadership",
    badge: "Premium",
    colors: ["#0a1628", "#c9a84c"],
    category: "Executive",
  },
  {
    id: "corporate_blue",
    name: "Corporate Blue",
    tagline: "Corporate · Finance",
    badge: null,
    colors: ["#1a56db", "#fff"],
    category: "Executive",
  },
  {
    id: "teal_executive",
    name: "Teal Executive",
    tagline: "Healthcare · Science",
    badge: null,
    colors: ["#134e4a", "#0d9488"],
    category: "Executive",
  },
  {
    id: "emerald_elegant",
    name: "Emerald Elegant",
    tagline: "Finance · Consulting",
    badge: null,
    colors: ["#065f46", "#10b981"],
    category: "Executive",
  },
  {
    id: "midnight_blue",
    name: "Midnight Blue",
    tagline: "Law · Government",
    badge: null,
    colors: ["#0d1b2a", "#fbbf24"],
    category: "Executive",
  },
  {
    id: "olive_executive",
    name: "Olive Executive",
    tagline: "Defense · Agriculture",
    badge: null,
    colors: ["#556b2f", "#d4c878"],
    category: "Executive",
  },
  {
    id: "gold_executive",
    name: "Gold Executive",
    tagline: "Banking · Investment",
    badge: null,
    colors: ["#1c0a00", "#d97706"],
    category: "Executive",
  },
  {
    id: "blue_gray_pro",
    name: "Blue Gray Pro",
    tagline: "Insurance · Banking",
    badge: null,
    colors: ["#334155", "#f8fafc"],
    category: "Executive",
  },
  {
    id: "royal_purple",
    name: "Royal Purple",
    tagline: "Executive · Premium · Leadership",
    badge: null,
    colors: ["#6D28D9", "#f5f3ff"],
    category: "Executive",
  },
  {
    id: "london_finance",
    name: "London Finance",
    tagline: "Banking · Finance",
    badge: "New",
    colors: ["#0F172A", "#D97706"],
    category: "Executive",
  },
  {
    id: "dubai_luxury",
    name: "Dubai Luxury",
    tagline: "Executive · Corporate",
    badge: "New",
    colors: ["#0d0a05", "#D97706"],
    category: "Executive",
  },
  {
    id: "hr_executive",
    name: "HR Executive",
    tagline: "HR · Management",
    badge: "New",
    colors: ["#14532d", "#15803D"],
    category: "Executive",
  },
  {
    id: "royal_purple_classic",
    name: "Royal Purple Classic",
    tagline: "Law · Government · Finance",
    badge: "New ✨",
    colors: ["#581C87", "#D97706"],
    category: "Executive",
  },
  {
    id: "dark_elegance",
    name: "Dark Elegance",
    tagline: "Executive · Premium",
    badge: "Dark ✨",
    colors: ["#1C1917", "#F59E0B"],
    category: "Executive",
  },
  {
    id: "copper_business",
    name: "Copper Business",
    tagline: "Architecture · Consulting",
    badge: "New ✨",
    colors: ["#B45309", "#FEF3C7"],
    category: "Executive",
  },
  {
    id: "purple_majestic",
    name: "Purple Majestic",
    tagline: "Creative · Premium · Executive",
    badge: "Premium ✨",
    colors: ["#6B21A8", "#faf5ff"],
    category: "Executive",
  },
  {
    id: "crimson_elite",
    name: "Crimson Elite",
    tagline: "Executive · Business",
    badge: "Premium ✨",
    colors: ["#DC2626", "#1F2937"],
    category: "Executive",
  },
  {
    id: "golden_premium",
    name: "Golden Premium",
    tagline: "Luxury · Executive · Banking",
    badge: "Luxury ✨",
    colors: ["#111827", "#F59E0B"],
    category: "Executive",
  },
  {
    id: "slate_gray",
    name: "Slate Gray Pro",
    tagline: "Corporate · Finance · Law",
    badge: "New ✨",
    colors: ["#334155", "#f8fafc"],
    category: "Executive",
  },
  {
    id: "elegant_black",
    name: "Elegant Black",
    tagline: "Luxury · Executive · Premium",
    badge: "Luxury ✨",
    colors: ["#0F172A", "#D97706"],
    category: "Executive",
  },
  {
    id: "sapphire_executive",
    name: "Sapphire Executive",
    tagline: "Executive · Leadership · C-Suite",
    badge: "Executive ✨",
    colors: ["#1D4ED8", "#dbeafe"],
    category: "Executive",
  },
  // Creative
  {
    id: "purple_professional",
    name: "Purple Professional",
    tagline: "Creative · Marketing",
    badge: null,
    colors: ["#6b21a8", "#7c3aed"],
    category: "Creative",
  },
  {
    id: "warm_orange",
    name: "Warm Orange",
    tagline: "Design · Retail",
    badge: null,
    colors: ["#b45309", "#fff7ed"],
    category: "Creative",
  },
  {
    id: "rose_gold",
    name: "Rose Gold",
    tagline: "Fashion · Beauty",
    badge: null,
    colors: ["#9f5d6e", "#c4879b"],
    category: "Creative",
  },
  {
    id: "crimson_bold",
    name: "Crimson Bold",
    tagline: "Media · Advertising",
    badge: null,
    colors: ["#dc143c", "#1a1a2e"],
    category: "Creative",
  },
  {
    id: "copper_luxe",
    name: "Copper Luxe",
    tagline: "Architecture · Art",
    badge: null,
    colors: ["#b87333", "#2c1810"],
    category: "Creative",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    tagline: "Hospitality · Food",
    badge: null,
    colors: ["#c1440e", "#fdf8f5"],
    category: "Creative",
  },
  {
    id: "ruby_red",
    name: "Ruby Red",
    tagline: "Entertainment · Events",
    badge: null,
    colors: ["#9b111e", "#1a0005"],
    category: "Creative",
  },
  {
    id: "coral_modern",
    name: "Coral Modern",
    tagline: "Social Media · Content",
    badge: null,
    colors: ["#e05252", "#f87171"],
    category: "Creative",
  },
  {
    id: "deep_red_bold",
    name: "Deep Red Bold",
    tagline: "Sports · Athletics",
    badge: null,
    colors: ["#7f1d1d", "#b91c1c"],
    category: "Creative",
  },
  {
    id: "magenta_creative",
    name: "Magenta Creative",
    tagline: "Design · Art Director",
    badge: null,
    colors: ["#a21caf", "#c026d3"],
    category: "Creative",
  },
  {
    id: "dark_purple_pro",
    name: "Dark Purple Pro",
    tagline: "Gaming · Esports",
    badge: "Dark Mode",
    colors: ["#1e1040", "#6d28d9"],
    category: "Creative",
  },
  {
    id: "hot_pink_creative",
    name: "Hot Pink Creative",
    tagline: "Fashion · Beauty · Events",
    badge: null,
    colors: ["#EC4899", "#fdf2f8"],
    category: "Creative",
  },
  {
    id: "sunset_gradient",
    name: "Sunset Gradient",
    tagline: "Creative · Marketing · Social",
    badge: null,
    colors: ["#F97316", "#EC4899"],
    category: "Creative",
  },
  {
    id: "ink_black",
    name: "Ink Black",
    tagline: "Photography · Art · Design",
    badge: "Dark Mode",
    colors: ["#0a0a0a", "#f8fafc"],
    category: "Creative",
  },
  {
    id: "bold_crimson",
    name: "Bold Crimson",
    tagline: "Media · Advertising · PR",
    badge: null,
    colors: ["#B91C1C", "#1a1a1a"],
    category: "Creative",
  },
  {
    id: "vibrant_orange",
    name: "Vibrant Orange",
    tagline: "Design · Creative · Freelance",
    badge: null,
    colors: ["#EA580C", "#fff7ed"],
    category: "Creative",
  },
  {
    id: "new_york_creative",
    name: "New York Creative",
    tagline: "Creative · Portfolio",
    badge: "New",
    colors: ["#F97316", "#1c1917"],
    category: "Creative",
  },
  {
    id: "paris_fashion",
    name: "Paris Fashion",
    tagline: "Fashion · Hospitality",
    badge: "New",
    colors: ["#F43F5E", "#fffafa"],
    category: "Creative",
  },
  {
    id: "marketing_vibrant",
    name: "Marketing Vibrant",
    tagline: "Marketing · Social Media",
    badge: "New",
    colors: ["#0891B2", "#8b5cf6"],
    category: "Creative",
  },
  {
    id: "freelancer_portfolio",
    name: "Freelancer Portfolio",
    tagline: "Freelance · Portfolio",
    badge: "New",
    colors: ["#111827", "#f9fafb"],
    category: "Creative",
  },
  {
    id: "neon_cyberpunk",
    name: "Neon Cyberpunk",
    tagline: "Developer · Cybersecurity",
    badge: "Dark ✨",
    colors: ["#0D1117", "#39FF14"],
    category: "Creative",
  },
  {
    id: "sunrise_gradient",
    name: "Sunrise Gradient",
    tagline: "Sales · Marketing",
    badge: "New ✨",
    colors: ["#F97316", "#FCD34D"],
    category: "Creative",
  },
  {
    id: "pink_modern",
    name: "Pink Modern",
    tagline: "Fashion · Marketing · Design",
    badge: "New ✨",
    colors: ["#DB2777", "#FCE7F3"],
    category: "Creative",
  },
  {
    id: "photo_sidebar",
    name: "Photo Sidebar",
    tagline: "Creative · Bold",
    badge: "New ✨",
    colors: ["#1E3A8A", "#FFFFFF"],
    category: "Creative",
  },
  {
    id: "architect_design",
    name: "Architect Design",
    tagline: "Architecture · Engineering",
    badge: "New ✨",
    colors: ["#111827", "#FAFAFA"],
    category: "Creative",
  },
  {
    id: "boutique_style",
    name: "Boutique Style",
    tagline: "Hospitality · Fashion · Events",
    badge: "New ✨",
    colors: ["#F43F5E", "#FFF1F2"],
    category: "Creative",
  },
  {
    id: "coral_creative",
    name: "Coral Creative",
    tagline: "Design · Creative · Freelance",
    badge: "Creative ✨",
    colors: ["#F97316", "#fff7f3"],
    category: "Creative",
  },
  {
    id: "violet_gradient",
    name: "Violet Gradient",
    tagline: "Tech · Creative · Trendy",
    badge: "Trending ✨",
    colors: ["#7C3AED", "#4F46E5"],
    category: "Creative",
  },
  {
    id: "warm_terra",
    name: "Warm Terra",
    tagline: "Architecture · Design · NGO",
    badge: "New ✨",
    colors: ["#C2410C", "#fff7ed"],
    category: "Creative",
  },
  // Academic
  {
    id: "burgundy_classic",
    name: "Burgundy Classic",
    tagline: "Legal · Academia",
    badge: null,
    colors: ["#7b1d3f", "#fdf8f8"],
    category: "Academic",
  },
  {
    id: "brown_classic",
    name: "Brown Classic",
    tagline: "Law · Notary",
    badge: null,
    colors: ["#78350f", "#fffbf5"],
    category: "Academic",
  },
  {
    id: "amber_warm",
    name: "Amber Warm",
    tagline: "Education · Teaching",
    badge: null,
    colors: ["#92400e", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "tan_classic",
    name: "Tan Classic",
    tagline: "Archaeology · History",
    badge: null,
    colors: ["#6b4c2a", "#fdf8f0"],
    category: "Academic",
  },
  {
    id: "cream_elegant",
    name: "Cream Elegant",
    tagline: "Literature · Publishing",
    badge: null,
    colors: ["#5c4a32", "#fdf8f0"],
    category: "Academic",
  },
  {
    id: "golden_academic",
    name: "Golden Academic",
    tagline: "Academia · Research · Teaching",
    badge: null,
    colors: ["#D97706", "#1c1208"],
    category: "Academic",
  },
  {
    id: "educator_classic",
    name: "Educator Classic",
    tagline: "Teaching · Academic",
    badge: "New",
    colors: ["#92400E", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "legal_professional",
    name: "Legal Professional",
    tagline: "Law · Legal",
    badge: "New",
    colors: ["#1F2937", "#9F1239"],
    category: "Academic",
  },
  {
    id: "graduate_fresh",
    name: "Graduate Fresh",
    tagline: "Students · Fresh Grads",
    badge: "New",
    colors: ["#EAB308", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "fresh_lime",
    name: "Fresh Lime",
    tagline: "Graduate · Creative",
    badge: "New ✨",
    colors: ["#65A30D", "#F7FEE7"],
    category: "Academic",
  },
  {
    id: "academic_research",
    name: "Academic Research",
    tagline: "Professor · Researcher",
    badge: "New ✨",
    colors: ["#374151", "#F9FAFB"],
    category: "Academic",
  },
  {
    id: "chocolate_brown",
    name: "Chocolate Brown",
    tagline: "Traditional · Professional",
    badge: "New ✨",
    colors: ["#78350F", "#fef3c7"],
    category: "Academic",
  },
  // Professional
  {
    id: "canva_blue_wave",
    name: "Blue Wave Professional",
    tagline: "Corporate · Modern · Professional",
    badge: "Professional ✨",
    colors: ["#1a56db", "#e8f0fe"],
    category: "Professional",
  },
  {
    id: "canva_dark_yellow",
    name: "Dark Gold Professional",
    tagline: "Executive · Premium · Professional",
    badge: "Professional ✨",
    colors: ["#1a1a1a", "#f59e0b"],
    category: "Professional",
  },
  {
    id: "canva_dark_navy",
    name: "Dark Navy Professional",
    tagline: "Professional · Navy · Elegant",
    badge: "Professional ✨",
    colors: ["#0f172a", "#38bdf8"],
    category: "Professional",
  },
  {
    id: "canva_crimson_pro",
    name: "Crimson Professional",
    tagline: "Bold · Creative · Professional",
    badge: "Professional ✨",
    colors: ["#dc2626", "#fff1f2"],
    category: "Professional",
  },
  {
    id: "canva_emerald_pro",
    name: "Emerald Professional",
    tagline: "Healthcare · Finance · Professional",
    badge: "Professional ✨",
    colors: ["#059669", "#ecfdf5"],
    category: "Professional",
  },
  {
    id: "canva_royal_purple",
    name: "Royal Purple Professional",
    tagline: "Creative · Premium · Professional",
    badge: "Professional ✨",
    colors: ["#7c3aed", "#f5f3ff"],
    category: "Professional",
  },
  {
    id: "canva_orange_spark",
    name: "Orange Spark Professional",
    tagline: "Marketing · Startup · Professional",
    badge: "Professional ✨",
    colors: ["#ea580c", "#fff7ed"],
    category: "Professional",
  },
  {
    id: "canva_golden_executive",
    name: "Golden Executive Professional",
    tagline: "Luxury · Banking · Professional",
    badge: "Professional ✨",
    colors: ["#111827", "#d97706"],
    category: "Professional",
  },
  {
    id: "canva_azure_fresh",
    name: "Azure Fresh Professional",
    tagline: "Tech · Corporate · Professional",
    badge: "Professional ✨",
    colors: ["#0284c7", "#e0f2fe"],
    category: "Professional",
  },
  {
    id: "canva_forest_green",
    name: "Forest Green Professional",
    tagline: "Nature · Environment · Professional",
    badge: "Professional ✨",
    colors: ["#166534", "#f0fdf4"],
    category: "Professional",
  },
  {
    id: "canva_midnight_black",
    name: "Midnight Black Professional",
    tagline: "Dark · Premium · Professional",
    badge: "Professional ✨",
    colors: ["#0a0a0a", "#6b7280"],
    category: "Professional",
  },
  {
    id: "canva_coral_modern",
    name: "Coral Modern Professional",
    tagline: "Creative · Fashion · Professional",
    badge: "Professional ✨",
    colors: ["#f43f5e", "#ffe4e6"],
    category: "Professional",
  },
];

// ── Validation helpers ────────────────────────────────────────────────────────
function validatePersonalDetails(
  details: PersonalDetails,
): Partial<Record<keyof PersonalDetails, string>> {
  const errors: Partial<Record<keyof PersonalDetails, string>> = {};
  if (!details.name.trim()) errors.name = "Full name is required";
  if (!details.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!details.phone.trim()) errors.phone = "Phone number is required";
  return errors;
}

// ── Color swatch for template cards ──────────────────────────────────────────
function ColorSwatch({
  colors,
  selected,
}: {
  colors: string[];
  selected: boolean;
}) {
  return (
    <div className="w-14 shrink-0 border-r border-border relative overflow-hidden rounded-l-md">
      <div className="w-full h-full flex flex-col min-h-[80px]">
        <div className="flex-1" style={{ background: colors[0] }} />
        <div className="flex-1" style={{ background: colors[1] }} />
      </div>
      {selected && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.4)" }}
        >
          <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
            <Check className="w-3 h-3 text-accent-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}

// ── Step 10: Template Selection ───────────────────────────────────────────────
function TemplateStep({
  selected,
  onSelect,
}: {
  selected: TemplateId;
  onSelect: (id: TemplateId) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const filtered =
    activeFilter === "All"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeFilter);

  return (
    <div className="flex flex-col gap-4">
      {/* Filter pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveFilter(cat)}
            data-ocid={`step-filter-${cat.toLowerCase()}`}
            className={[
              "px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border whitespace-nowrap shrink-0 min-h-[32px]",
              activeFilter === cat
                ? cat === "Professional"
                  ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                  : cat === "Signature"
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-primary text-primary-foreground border-primary shadow-sm"
                : cat === "Professional"
                  ? "bg-violet-50 text-violet-700 border-violet-300 hover:bg-violet-100"
                  : cat === "Signature"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-primary",
            ].join(" ")}
          >
            {cat}
            {cat !== "All" && (
              <span className="ml-1 opacity-70">
                ({TEMPLATES.filter((t) => t.category === cat).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} templates
      </p>

      {/* Template grid */}
      <div className="grid grid-cols-1 gap-2.5">
        {filtered.map(({ id, name, tagline, badge, colors }, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: Math.min(i * 0.025, 0.35) }}
          >
            <Card
              className={[
                "overflow-hidden cursor-pointer transition-smooth hover:shadow-elevated",
                selected === id
                  ? "ring-2 ring-accent shadow-elevated"
                  : "shadow-card hover:ring-1 hover:ring-primary/30",
              ].join(" ")}
              onClick={() => onSelect(id)}
              data-ocid={`step-template-${id}`}
            >
              <div className="flex gap-0">
                <ColorSwatch colors={colors} selected={selected === id} />
                <div className="flex-1 p-3 min-w-0">
                  <div className="flex items-start justify-between gap-1 mb-0.5">
                    <h3 className="font-display font-semibold text-foreground text-xs leading-tight">
                      {name}
                    </h3>
                    {badge && (
                      <Badge
                        variant="secondary"
                        className="shrink-0 text-[9px] px-1 py-0 h-4 bg-accent/10 text-accent border-accent/20"
                      >
                        <Star className="w-2 h-2 mr-0.5" />
                        {badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground">{tagline}</p>
                  {selected === id && (
                    <span className="text-[10px] text-accent font-semibold">
                      ✓ Selected
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ── Step 12: Download CV ──────────────────────────────────────────────────────
function DownloadStep({
  selectedTemplate,
  onStartOver,
}: {
  selectedTemplate: TemplateId;
  onStartOver: () => void;
}) {
  const templateName =
    TEMPLATES.find((t) => t.id === selectedTemplate)?.name ?? selectedTemplate;
  const templateColors = TEMPLATES.find((t) => t.id === selectedTemplate)
    ?.colors ?? ["#16a34a", "#fff"];

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Success header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center">
          <Download className="w-8 h-8 text-accent" />
        </div>
        <h3 className="font-display text-2xl font-bold text-foreground">
          Your CV is ready!
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Click the button below to download your professional CV as a PDF. It
          will save directly to your device.
        </p>
      </motion.div>

      {/* Selected template preview pill */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-card shadow-card"
      >
        <div className="flex gap-0.5 rounded overflow-hidden">
          <div
            className="w-4 h-7 shrink-0"
            style={{ background: templateColors[0] }}
          />
          <div
            className="w-4 h-7 shrink-0"
            style={{ background: templateColors[1] }}
          />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Selected template</p>
          <p className="text-sm font-semibold text-foreground">
            {templateName}
          </p>
        </div>
        <Check className="w-4 h-4 text-accent ml-auto" />
      </motion.div>

      {/* Download button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <DownloadButton size="lg" label="Download CV as PDF" />
      </motion.div>

      {/* Note */}
      <p className="text-xs text-muted-foreground text-center max-w-xs">
        Works on Android, iOS & Desktop — saves directly to your storage with
        all data included. No print dialog.
      </p>

      {/* Start over */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onStartOver}
          data-ocid="create-new-cv-btn"
          className="gap-2 transition-smooth"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Create New CV
        </Button>
      </motion.div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function CreatePage() {
  const {
    currentResume,
    currentStep,
    sectionOrder,
    selectedTemplate,
    lastSaved,
    setCurrentResume,
    setCurrentStep,
    setSectionOrder,
    setSelectedTemplate,
    resetForm,
  } = useResumeStore();

  const { saveNow, autoSaveStatus } = useAutoSave();
  const navigate = useNavigate();

  const [personalErrors, setPersonalErrors] = useState<
    Partial<Record<keyof PersonalDetails, string>>
  >({});
  const [showQualError, setShowQualError] = useState(false);
  const [showSkillError, setShowSkillError] = useState(false);

  const validateStep = useCallback(
    (step: number): boolean => {
      if (step === 1) {
        const errors = validatePersonalDetails(currentResume.personalDetails);
        setPersonalErrors(errors);
        return Object.keys(errors).length === 0;
      }
      if (step === 3) {
        if (currentResume.qualifications.length === 0) {
          setShowQualError(true);
          return false;
        }
        setShowQualError(false);
      }
      if (step === 5) {
        if (currentResume.skills.length === 0) {
          setShowSkillError(true);
          return false;
        }
        setShowSkillError(false);
      }
      return true;
    },
    [currentResume],
  );

  const handleNext = async () => {
    if (!validateStep(currentStep)) {
      toast.error("Please complete required fields before continuing.");
      return;
    }
    await saveNow();
    setCurrentStep(Math.min(currentStep + 1, STEPS.length - 1));
  };

  const handlePrev = () => {
    setCurrentStep(Math.max(currentStep - 1, 0));
  };

  const handleStepClick = (i: number) => {
    if (i < currentStep) {
      setCurrentStep(i);
    }
  };

  const handleFinish = async () => {
    await saveNow();
    toast.success("Resume saved!");
  };

  const handleStartOver = () => {
    resetForm();
    navigate({ to: "/create" });
  };

  return (
    <MultiStepForm
      steps={STEPS}
      currentStep={currentStep}
      onStepClick={handleStepClick}
      onPrev={handlePrev}
      onNext={handleNext}
      onSave={saveNow}
      onFinish={handleFinish}
      isSaving={autoSaveStatus === "saving"}
      saveStatus={autoSaveStatus}
      lastSaved={lastSaved}
      isLastStep={currentStep === STEPS.length - 1}
    >
      {currentStep === 0 && (
        <FormStep1ProfilePicture
          profilePictureUrl={currentResume.profilePictureUrl}
          onChange={(url) => setCurrentResume({ profilePictureUrl: url })}
          onSkip={handleNext}
        />
      )}

      {currentStep === 1 && (
        <FormStep2PersonalDetails
          details={currentResume.personalDetails}
          errors={personalErrors}
          onChange={(d) => {
            setCurrentResume({ personalDetails: d });
            if (Object.keys(personalErrors).length > 0) {
              setPersonalErrors(validatePersonalDetails(d));
            }
          }}
        />
      )}

      {currentStep === 2 && (
        <FormStepAboutMe
          aboutMe={currentResume.aboutMe ?? ""}
          onChange={(value) => setCurrentResume({ aboutMe: value })}
        />
      )}

      {currentStep === 3 && (
        <FormStep3Qualifications
          qualifications={currentResume.qualifications}
          showError={showQualError}
          onChange={(q) => {
            setCurrentResume({ qualifications: q });
            if (q.length > 0) setShowQualError(false);
          }}
        />
      )}

      {currentStep === 4 && (
        <FormStep4WorkExperience
          experiences={currentResume.workExperience}
          onChange={(w) => setCurrentResume({ workExperience: w })}
        />
      )}

      {currentStep === 5 && (
        <FormStep5Skills
          skills={currentResume.skills}
          showError={showSkillError}
          onChange={(s) => {
            setCurrentResume({ skills: s });
            if (s.length > 0) setShowSkillError(false);
          }}
        />
      )}

      {currentStep === 6 && (
        <FormStep6Projects
          projects={currentResume.projects}
          onChange={(p) => setCurrentResume({ projects: p })}
        />
      )}

      {currentStep === 7 && (
        <FormStep7Languages
          languages={currentResume.languages ?? []}
          onChange={(langs) => setCurrentResume({ languages: langs })}
        />
      )}

      {currentStep === 8 && (
        <FormStepReferences
          references={currentResume.references ?? []}
          onChange={(refs) => setCurrentResume({ references: refs })}
        />
      )}

      {currentStep === 9 && (
        <Card className="p-6 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-1">
            Arrange Section Order
          </h3>
          <p className="text-sm text-muted-foreground mb-5">
            Drag or use arrows to change how sections appear in your resume.
          </p>
          <SectionOrderPanel
            sectionOrder={sectionOrder}
            onChange={setSectionOrder}
          />
        </Card>
      )}

      {currentStep === 10 && (
        <TemplateStep
          selected={selectedTemplate}
          onSelect={setSelectedTemplate}
        />
      )}

      {currentStep === 11 && <FontSelector />}

      {currentStep === 12 && (
        <DownloadStep
          selectedTemplate={selectedTemplate}
          onStartOver={handleStartOver}
        />
      )}
    </MultiStepForm>
  );
}
