import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { Check, Eye, Save, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import ResumePreview from "../components/ResumePreview";
import { useResumeBackend } from "../hooks/useResumeBackend";
import { useResumeStore } from "../store/resumeStore";
import type { TemplateId } from "../types/resume";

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

const templates: {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  badge: string | null;
  colors: string[];
  category: FilterCategory;
}[] = [
  // ── Signature templates (user-provided designs) ──
  {
    id: "blue_wave_signature",
    name: "Blue Wave Signature",
    tagline: "Professional · Modern · Signature",
    description:
      "Bold blue wave header with circular profile photo, timeline education, and skill progress bars. Signature-quality two-column layout.",
    badge: "Signature ✨",
    colors: ["#1565C0", "#E8F4FD"],
    category: "Signature",
  },
  {
    id: "dark_yellow_signature",
    name: "Dark Gold Signature",
    tagline: "Executive · Premium · Signature",
    description:
      "Dark sidebar with gold accents, geometric shapes, and dot-rated skills. Signature luxury executive layout.",
    badge: "Signature ✨",
    colors: ["#1A1A1A", "#FFD700"],
    category: "Signature",
  },
  {
    id: "navy_twocol_signature",
    name: "Navy Two-Column Signature",
    tagline: "Corporate · Navy · Signature",
    description:
      "Deep navy header with circular profile, two-column body: education/skills left, experience/projects right. Commanding signature design.",
    badge: "Signature ✨",
    colors: ["#1B2A4A", "#4A90D9"],
    category: "Signature",
  },
  {
    id: "classic",
    name: "Classic Elegant",
    tagline: "Corporate · Traditional",
    description:
      "Timeless serif layout, perfect for corporate roles and formal industries. ATS-friendly.",
    badge: "Most Popular",
    colors: ["#333", "#666"],
    category: "Minimal",
  },
  {
    id: "modern",
    name: "Modern Minimalist",
    tagline: "Tech · Design · Creative",
    description:
      "Bold two-column layout with sidebar for skills. Ideal for tech and design professionals.",
    badge: "Trending",
    colors: ["#1e3a5f", "#0d9488"],
    category: "Modern",
  },
  {
    id: "minimal",
    name: "Minimal Clean",
    tagline: "Academic · Executive",
    description:
      "Ultra-clean whitespace-driven design. Maximum readability with minimal visual noise.",
    badge: null,
    colors: ["#222", "#ddd"],
    category: "Minimal",
  },
  {
    id: "executive_navy",
    name: "Executive Navy",
    tagline: "Executive · Leadership",
    description:
      "Deep navy with gold accents. Commanding presence for senior executives.",
    badge: "Premium",
    colors: ["#0a1628", "#c9a84c"],
    category: "Executive",
  },
  {
    id: "corporate_blue",
    name: "Corporate Blue",
    tagline: "Corporate · Finance",
    description:
      "Royal blue with clean white layout. Professional and trustworthy.",
    badge: null,
    colors: ["#1a56db", "#fff"],
    category: "Executive",
  },
  {
    id: "forest_green",
    name: "Forest Green",
    tagline: "Environmental · Natural",
    description:
      "Deep forest green with cream background. Organic and professional.",
    badge: null,
    colors: ["#1a4731", "#f9fdf7"],
    category: "Modern",
  },
  {
    id: "burgundy_classic",
    name: "Burgundy Classic",
    tagline: "Legal · Academia",
    description:
      "Wine red serif design with ivory background. Distinguished and traditional.",
    badge: null,
    colors: ["#7b1d3f", "#fdf8f8"],
    category: "Academic",
  },
  {
    id: "slate_modern",
    name: "Slate Modern",
    tagline: "Tech · Startups",
    description:
      "Dark charcoal with electric blue accents. Sharp and modern for tech roles.",
    badge: "Dark Mode",
    colors: ["#0f172a", "#3d8ef0"],
    category: "Modern",
  },
  {
    id: "purple_professional",
    name: "Purple Professional",
    tagline: "Creative · Marketing",
    description: "Deep purple with lavender accents. Creative yet polished.",
    badge: null,
    colors: ["#6b21a8", "#7c3aed"],
    category: "Creative",
  },
  {
    id: "warm_orange",
    name: "Warm Orange",
    tagline: "Design · Retail",
    description: "Burnt orange with sand tones. Warm and inviting personality.",
    badge: null,
    colors: ["#b45309", "#fff7ed"],
    category: "Creative",
  },
  {
    id: "teal_executive",
    name: "Teal Executive",
    tagline: "Healthcare · Science",
    description: "Dark teal with silver accents. Professional and calming.",
    badge: null,
    colors: ["#134e4a", "#0d9488"],
    category: "Executive",
  },
  {
    id: "rose_gold",
    name: "Rose Gold",
    tagline: "Fashion · Beauty",
    description:
      "Blush pink with rose gold accents. Sophisticated and elegant.",
    badge: null,
    colors: ["#9f5d6e", "#c4879b"],
    category: "Creative",
  },
  {
    id: "carbon_dark",
    name: "Carbon Dark",
    tagline: "Dev · Engineering",
    description: "Near-black with cyan accents. Sleek developer aesthetic.",
    badge: "Dark Mode",
    colors: ["#0d1117", "#22d3ee"],
    category: "Modern",
  },
  {
    id: "cobalt_blue",
    name: "Cobalt Blue",
    tagline: "Sales · Business",
    description:
      "Cobalt blue with orange accents. Bold contrast for sales professionals.",
    badge: null,
    colors: ["#0047ab", "#ff6600"],
    category: "Modern",
  },
  {
    id: "emerald_elegant",
    name: "Emerald Elegant",
    tagline: "Finance · Consulting",
    description: "Emerald green with white. Clean and sophisticated presence.",
    badge: null,
    colors: ["#065f46", "#10b981"],
    category: "Executive",
  },
  {
    id: "crimson_bold",
    name: "Crimson Bold",
    tagline: "Media · Advertising",
    description: "Crimson with dark gray. Bold and attention-grabbing.",
    badge: null,
    colors: ["#dc143c", "#1a1a2e"],
    category: "Creative",
  },
  {
    id: "midnight_blue",
    name: "Midnight Blue",
    tagline: "Law · Government",
    description:
      "Midnight blue with gold stars. Prestigious and authoritative.",
    badge: null,
    colors: ["#0d1b2a", "#fbbf24"],
    category: "Executive",
  },
  {
    id: "copper_luxe",
    name: "Copper Luxe",
    tagline: "Architecture · Art",
    description: "Copper tones with dark chocolate. Luxurious and distinctive.",
    badge: null,
    colors: ["#b87333", "#2c1810"],
    category: "Creative",
  },
  {
    id: "sage_professional",
    name: "Sage Professional",
    tagline: "Education · NGO",
    description: "Sage green with warm white. Balanced and approachable.",
    badge: null,
    colors: ["#4a7c59", "#f7faf7"],
    category: "Minimal",
  },
  {
    id: "indigo_modern",
    name: "Indigo Modern",
    tagline: "Product · UX",
    description: "Indigo with peach accents. Modern and creative.",
    badge: null,
    colors: ["#4338ca", "#fb923c"],
    category: "Modern",
  },
  {
    id: "stone_gray",
    name: "Stone Gray",
    tagline: "Engineering · Manufacturing",
    description: "Warm gray with teal. Industrial and reliable.",
    badge: null,
    colors: ["#44827f", "#1c2b2b"],
    category: "Minimal",
  },
  {
    id: "violet_corporate",
    name: "Violet Corporate",
    tagline: "Tech · Innovation",
    description: "Violet with silver. Innovative and corporate.",
    badge: null,
    colors: ["#5b21b6", "#8b5cf6"],
    category: "Modern",
  },
  {
    id: "ocean_blue",
    name: "Ocean Blue",
    tagline: "Marine · Travel",
    description: "Ocean blue with seafoam. Expansive and refreshing.",
    badge: null,
    colors: ["#0c2340", "#0369a1"],
    category: "Modern",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    tagline: "Hospitality · Food",
    description: "Terracotta red with cream. Warm and inviting.",
    badge: null,
    colors: ["#c1440e", "#fdf8f5"],
    category: "Creative",
  },
  {
    id: "charcoal_modern",
    name: "Charcoal Modern",
    tagline: "Creative · Freelance",
    description: "Charcoal with yellow accents. Bold and contemporary.",
    badge: null,
    colors: ["#111827", "#fde047"],
    category: "Creative",
  },
  {
    id: "steel_blue",
    name: "Steel Blue",
    tagline: "Military · Aviation",
    description: "Steel blue with light gray. Solid and dependable.",
    badge: null,
    colors: ["#4682b4", "#f5f8fc"],
    category: "Minimal",
  },
  {
    id: "olive_executive",
    name: "Olive Executive",
    tagline: "Defense · Agriculture",
    description: "Olive green with gold. Earthy and distinguished.",
    badge: null,
    colors: ["#556b2f", "#d4c878"],
    category: "Executive",
  },
  {
    id: "ruby_red",
    name: "Ruby Red",
    tagline: "Entertainment · Events",
    description: "Ruby red with dark navy sidebar. Dramatic and striking.",
    badge: null,
    colors: ["#9b111e", "#1a0005"],
    category: "Creative",
  },
  {
    id: "navy_timeline",
    name: "Navy Timeline",
    tagline: "Project Mgmt · Operations",
    description: "Navy with timeline layout. Clear progression and structure.",
    badge: null,
    colors: ["#1e3a6e", "#7aa2d4"],
    category: "Modern",
  },
  {
    id: "plum_sidebar",
    name: "Plum Sidebar",
    tagline: "HR · Recruitment",
    description:
      "Deep plum sidebar with clean main area. Structured and elegant.",
    badge: null,
    colors: ["#4c1d95", "#6d28d9"],
    category: "Modern",
  },
  {
    id: "green_minimal",
    name: "Green Minimal",
    tagline: "Sustainability · Tech",
    description: "Clean green minimal layout. Fresh and professional.",
    badge: null,
    colors: ["#15803d", "#052e16"],
    category: "Minimal",
  },
  {
    id: "gold_executive",
    name: "Gold Executive",
    tagline: "Banking · Investment",
    description: "Gold with dark chocolate. Wealthy and authoritative.",
    badge: null,
    colors: ["#1c0a00", "#d97706"],
    category: "Executive",
  },
  {
    id: "dark_teal_card",
    name: "Dark Teal Card",
    tagline: "Healthcare · Wellness",
    description: "Dark teal card-based layout. Clean and structured.",
    badge: null,
    colors: ["#042f2e", "#0d9488"],
    category: "Modern",
  },
  {
    id: "coral_modern",
    name: "Coral Modern",
    tagline: "Social Media · Content",
    description: "Coral gradient with modern layout. Vibrant and engaging.",
    badge: null,
    colors: ["#e05252", "#f87171"],
    category: "Creative",
  },
  {
    id: "slate_timeline",
    name: "Slate Timeline",
    tagline: "Research · Analytics",
    description: "Slate gray timeline layout. Methodical and clear.",
    badge: null,
    colors: ["#475569", "#1e293b"],
    category: "Modern",
  },
  {
    id: "brown_classic",
    name: "Brown Classic",
    tagline: "Law · Notary",
    description: "Brown serif classic centered design. Trustworthy and formal.",
    badge: null,
    colors: ["#78350f", "#fffbf5"],
    category: "Academic",
  },
  {
    id: "cyan_tech",
    name: "Cyan Tech",
    tagline: "Cybersecurity · IT",
    description:
      "Dark background with cyan. Hacker aesthetic meets professionalism.",
    badge: "Dark Mode",
    colors: ["#0a1929", "#06b6d4"],
    category: "Modern",
  },
  {
    id: "lavender_clean",
    name: "Lavender Clean",
    tagline: "Counseling · Psychology",
    description: "Lavender with clean white. Calm and approachable.",
    badge: null,
    colors: ["#7c3aed", "#f5f3ff"],
    category: "Minimal",
  },
  {
    id: "deep_red_bold",
    name: "Deep Red Bold",
    tagline: "Sports · Athletics",
    description: "Deep red with bold header. Energetic and powerful.",
    badge: null,
    colors: ["#7f1d1d", "#b91c1c"],
    category: "Creative",
  },
  {
    id: "blue_gray_pro",
    name: "Blue Gray Pro",
    tagline: "Insurance · Banking",
    description: "Blue-gray professional palette. Reliable and stable.",
    badge: null,
    colors: ["#334155", "#f8fafc"],
    category: "Executive",
  },
  {
    id: "pine_green",
    name: "Pine Green",
    tagline: "Forestry · Environment",
    description: "Pine green card-based layout. Natural and trustworthy.",
    badge: null,
    colors: ["#14532d", "#f0fdf4"],
    category: "Modern",
  },
  {
    id: "amber_warm",
    name: "Amber Warm",
    tagline: "Education · Teaching",
    description:
      "Warm amber with serif typography. Approachable and knowledgeable.",
    badge: null,
    colors: ["#92400e", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "navy_split",
    name: "Navy Split",
    tagline: "Consulting · Strategy",
    description: "Split navy header layout. Strategic and structured.",
    badge: null,
    colors: ["#0a1628", "#1e3a6e"],
    category: "Executive",
  },
  {
    id: "magenta_creative",
    name: "Magenta Creative",
    tagline: "Design · Art Director",
    description:
      "Magenta gradient with modern layout. Bold creative statement.",
    badge: null,
    colors: ["#a21caf", "#c026d3"],
    category: "Creative",
  },
  {
    id: "charcoal_card",
    name: "Charcoal Card",
    tagline: "IT · Systems Admin",
    description: "Full dark mode with card blocks. Technical and modern.",
    badge: "Dark Mode",
    colors: ["#111827", "#1f2937"],
    category: "Modern",
  },
  {
    id: "sea_green_clean",
    name: "Sea Green Clean",
    tagline: "Marine Biology · Science",
    description: "Sea green with clean white. Fresh and professional.",
    badge: null,
    colors: ["#047857", "#022c22"],
    category: "Minimal",
  },
  {
    id: "dark_purple_pro",
    name: "Dark Purple Pro",
    tagline: "Gaming · Esports",
    description: "Full dark purple mode. Bold and immersive.",
    badge: "Dark Mode",
    colors: ["#1e1040", "#6d28d9"],
    category: "Creative",
  },
  {
    id: "tan_classic",
    name: "Tan Classic",
    tagline: "Archaeology · History",
    description:
      "Warm tan serif centered design. Historical and distinguished.",
    badge: null,
    colors: ["#6b4c2a", "#fdf8f0"],
    category: "Academic",
  },
  {
    id: "electric_blue",
    name: "Electric Blue",
    tagline: "Software · Cloud",
    description: "Electric blue gradient header. Dynamic and modern.",
    badge: null,
    colors: ["#1e3a8a", "#2563eb"],
    category: "Modern",
  },
  {
    id: "forest_sidebar",
    name: "Forest Sidebar",
    tagline: "Botany · Nature",
    description: "Forest green sidebar layout. Grounded and organized.",
    badge: null,
    colors: ["#14532d", "#4ade80"],
    category: "Modern",
  },
  {
    id: "cream_elegant",
    name: "Cream Elegant",
    tagline: "Literature · Publishing",
    description: "Cream serif with ornamental dividers. Refined and literary.",
    badge: null,
    colors: ["#5c4a32", "#fdf8f0"],
    category: "Academic",
  },
  {
    id: "graphite_modern",
    name: "Graphite Modern",
    tagline: "Civil Eng · Architecture",
    description:
      "Graphite header with clean white body. Structured and precise.",
    badge: null,
    colors: ["#404040", "#f9fafb"],
    category: "Minimal",
  },
  {
    id: "bold_crimson",
    name: "Bold Crimson",
    tagline: "Media · Advertising · PR",
    description:
      "Bold crimson accents with high-contrast layout. Attention-commanding design for media roles.",
    badge: null,
    colors: ["#B91C1C", "#1a1a1a"],
    category: "Creative",
  },
  {
    id: "vibrant_orange",
    name: "Vibrant Orange",
    tagline: "Design · Creative · Freelance",
    description:
      "Vibrant orange header with clean white body. Energetic and creative for design professionals.",
    badge: null,
    colors: ["#EA580C", "#fff7ed"],
    category: "Creative",
  },
  {
    id: "royal_purple",
    name: "Royal Purple",
    tagline: "Executive · Premium · Leadership",
    description:
      "Rich royal purple sidebar with gold accents. Regal and authoritative for senior roles.",
    badge: null,
    colors: ["#6D28D9", "#f5f3ff"],
    category: "Executive",
  },
  {
    id: "golden_academic",
    name: "Golden Academic",
    tagline: "Academia · Research · Teaching",
    description:
      "Gold and dark tone academic layout. Prestigious and scholarly for academic professionals.",
    badge: null,
    colors: ["#D97706", "#1c1208"],
    category: "Academic",
  },
  {
    id: "hot_pink_creative",
    name: "Hot Pink Creative",
    tagline: "Fashion · Beauty · Events",
    description:
      "Hot pink gradient header with bold typography. Trendy and expressive.",
    badge: null,
    colors: ["#EC4899", "#fdf2f8"],
    category: "Creative",
  },
  {
    id: "deep_ocean",
    name: "Deep Ocean",
    tagline: "Marine · Science · Research",
    description:
      "Deep ocean blue with aqua accents. Professional and immersive for marine roles.",
    badge: null,
    colors: ["#0C2340", "#06B6D4"],
    category: "Modern",
  },
  {
    id: "sunset_gradient",
    name: "Sunset Gradient",
    tagline: "Creative · Marketing · Social",
    description:
      "Warm sunset gradient from orange to pink. Vibrant and modern for marketing.",
    badge: null,
    colors: ["#F97316", "#EC4899"],
    category: "Creative",
  },
  {
    id: "mint_fresh",
    name: "Mint Fresh",
    tagline: "Healthcare · Wellness · Tech",
    description:
      "Refreshing mint green palette with clean white. Calm and professional.",
    badge: null,
    colors: ["#10B981", "#ecfdf5"],
    category: "Minimal",
  },
  {
    id: "ink_black",
    name: "Ink Black",
    tagline: "Photography · Art · Design",
    description:
      "Pure ink black with white accents. Dramatic and bold for artists and creatives.",
    badge: "Dark Mode",
    colors: ["#0a0a0a", "#f8fafc"],
    category: "Creative",
  },
  {
    id: "azure_clean",
    name: "Azure Clean",
    tagline: "Tech · Corporate · Modern",
    description:
      "Azure blue header with ultra-clean white body. Crisp and professional.",
    badge: null,
    colors: ["#0284C7", "#f0f9ff"],
    category: "Modern",
  },
  {
    id: "berlin_modern",
    name: "Berlin Modern",
    tagline: "Corporate · European",
    description:
      "Gray sidebar European professional design. Subdued, clean, and sophisticated.",
    badge: "New",
    colors: ["#374151", "#f9fafb"],
    category: "Modern",
  },
  {
    id: "tokyo_tech",
    name: "Tokyo Tech",
    tagline: "Tech · Engineering",
    description:
      "Japanese-inspired minimalism with red accents. Highly structured for tech professionals.",
    badge: "New",
    colors: ["#111827", "#DC2626"],
    category: "Modern",
  },
  {
    id: "london_finance",
    name: "London Finance",
    tagline: "Banking · Finance",
    description:
      "Dark navy header with gold separator. Conservative layout for finance and banking.",
    badge: "New",
    colors: ["#0F172A", "#D97706"],
    category: "Executive",
  },
  {
    id: "new_york_creative",
    name: "New York Creative",
    tagline: "Creative · Portfolio",
    description:
      "Bold typography with orange accents. Portfolio-style layout for creative professionals.",
    badge: "New",
    colors: ["#F97316", "#1c1917"],
    category: "Creative",
  },
  {
    id: "dubai_luxury",
    name: "Dubai Luxury",
    tagline: "Executive · Corporate",
    description:
      "Gold and black luxury theme with ornamental accents. Premium executive feel.",
    badge: "New",
    colors: ["#0d0a05", "#D97706"],
    category: "Executive",
  },
  {
    id: "paris_fashion",
    name: "Paris Fashion",
    tagline: "Fashion · Hospitality",
    description:
      "Elegant French style with rose accents and italic typography.",
    badge: "New",
    colors: ["#F43F5E", "#fffafa"],
    category: "Creative",
  },
  {
    id: "silicon_valley",
    name: "Silicon Valley",
    tagline: "Software · Startups",
    description:
      "Clean Apple-inspired design with blue accents. For engineers and startup roles.",
    badge: "New",
    colors: ["#2563EB", "#eff6ff"],
    category: "Modern",
  },
  {
    id: "medical_pro",
    name: "Medical Pro",
    tagline: "Healthcare · Medical",
    description:
      "Clean white with medical blue. Conservative and trustworthy for healthcare.",
    badge: "New",
    colors: ["#0EA5E9", "#f0f9ff"],
    category: "Minimal",
  },
  {
    id: "educator_classic",
    name: "Educator Classic",
    tagline: "Teaching · Academic",
    description:
      "Warm brown tones with book-themed design. Education section prominent.",
    badge: "New",
    colors: ["#92400E", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "legal_professional",
    name: "Legal Professional",
    tagline: "Law · Legal",
    description:
      "Dark gray with burgundy accents. Formal serif-inspired layout for lawyers.",
    badge: "New",
    colors: ["#1F2937", "#9F1239"],
    category: "Academic",
  },
  {
    id: "engineer_blueprint",
    name: "Engineer Blueprint",
    tagline: "Civil · Mechanical Eng",
    description:
      "Blueprint-inspired navy on light gray. Technical grid for engineering roles.",
    badge: "New",
    colors: ["#1e3a8a", "#F3F4F6"],
    category: "Modern",
  },
  {
    id: "marketing_vibrant",
    name: "Marketing Vibrant",
    tagline: "Marketing · Social Media",
    description:
      "Colorful gradient sections with multi-color skill bars. Dynamic and creative.",
    badge: "New",
    colors: ["#0891B2", "#8b5cf6"],
    category: "Creative",
  },
  {
    id: "hr_executive",
    name: "HR Executive",
    tagline: "HR · Management",
    description:
      "Warm green sidebar with people-focused design. Soft and professional for HR.",
    badge: "New",
    colors: ["#14532d", "#15803D"],
    category: "Executive",
  },
  {
    id: "freelancer_portfolio",
    name: "Freelancer Portfolio",
    tagline: "Freelance · Portfolio",
    description:
      "Projects section front and center. Skills as colored tech stack bubbles.",
    badge: "New",
    colors: ["#111827", "#f9fafb"],
    category: "Creative",
  },
  {
    id: "graduate_fresh",
    name: "Graduate Fresh",
    tagline: "Students · Fresh Grads",
    description:
      "Bright yellow and white with colorful skill bubbles. Energetic and youthful.",
    badge: "New",
    colors: ["#EAB308", "#fffbeb"],
    category: "Academic",
  },
  {
    id: "azure_timeline",
    name: "Azure Timeline",
    tagline: "Tech · Project Managers",
    description:
      "Azure blue gradient header with vertical timeline layout. Distinctive milestones.",
    badge: "New ✨",
    colors: ["#0284C7", "#F0F9FF"],
    category: "Modern",
  },
  {
    id: "neon_cyberpunk",
    name: "Neon Cyberpunk",
    tagline: "Developer · Cybersecurity",
    description:
      "Dark background with neon green accents. Futuristic terminal-style design.",
    badge: "Dark ✨",
    colors: ["#0D1117", "#39FF14"],
    category: "Creative",
  },
  {
    id: "royal_purple_classic",
    name: "Royal Purple Classic",
    tagline: "Law · Government · Finance",
    description:
      "Royal purple sidebar with gold accents. Old-world professional elegance.",
    badge: "New ✨",
    colors: ["#581C87", "#D97706"],
    category: "Executive",
  },
  {
    id: "sunrise_gradient",
    name: "Sunrise Gradient",
    tagline: "Sales · Marketing",
    description:
      "Orange to yellow gradient header. Skills as sunrise-colored progress bars.",
    badge: "New ✨",
    colors: ["#F97316", "#FCD34D"],
    category: "Creative",
  },
  {
    id: "dark_elegance",
    name: "Dark Elegance",
    tagline: "Executive · Premium",
    description:
      "Near-black with gold accents. Sophisticated dark theme with dot-indicator skills.",
    badge: "Dark ✨",
    colors: ["#1C1917", "#F59E0B"],
    category: "Executive",
  },
  {
    id: "fresh_lime",
    name: "Fresh Lime",
    tagline: "Graduate · Creative",
    description:
      "Lime green sidebar with white text. Clean white main area. Youthful and modern.",
    badge: "New ✨",
    colors: ["#65A30D", "#F7FEE7"],
    category: "Academic",
  },
  {
    id: "pink_modern",
    name: "Pink Modern",
    tagline: "Fashion · Marketing · Design",
    description:
      "Deep pink gradient header with percentage skill bars. Trendy and professional.",
    badge: "New ✨",
    colors: ["#DB2777", "#FCE7F3"],
    category: "Creative",
  },
  {
    id: "copper_business",
    name: "Copper Business",
    tagline: "Architecture · Consulting",
    description:
      "Copper accent lines on white. Warm metallic professional look.",
    badge: "New ✨",
    colors: ["#B45309", "#FEF3C7"],
    category: "Executive",
  },
  {
    id: "ultra_minimal",
    name: "Ultra Minimal",
    tagline: "Senior Exec · Academic",
    description:
      "Pure white with only black text and gray lines. Scandinavian design philosophy.",
    badge: "New ✨",
    colors: ["#111827", "#F9FAFB"],
    category: "Minimal",
  },
  {
    id: "photo_sidebar",
    name: "Photo Sidebar",
    tagline: "Creative · Bold",
    description:
      "Large photo panel with deep blue background. Bold photo-centric layout.",
    badge: "New ✨",
    colors: ["#1E3A8A", "#FFFFFF"],
    category: "Creative",
  },
  {
    id: "two_pane_modern",
    name: "Two Pane Modern",
    tagline: "Tech · Business",
    description:
      "Equal two-column layout with indigo gradient header. Left: edu/skills, Right: experience.",
    badge: "New ✨",
    colors: ["#4338CA", "#312E81"],
    category: "Modern",
  },
  {
    id: "academic_research",
    name: "Academic Research",
    tagline: "Professor · Researcher",
    description:
      "Centered name with institutional horizontal rule. Conservative serif typography.",
    badge: "New ✨",
    colors: ["#374151", "#F9FAFB"],
    category: "Academic",
  },
  {
    id: "architect_design",
    name: "Architect Design",
    tagline: "Architecture · Engineering",
    description:
      "Grid-based layout with visible grid lines. Block-cap name, geometric section markers.",
    badge: "New ✨",
    colors: ["#111827", "#FAFAFA"],
    category: "Creative",
  },
  {
    id: "boutique_style",
    name: "Boutique Style",
    tagline: "Hospitality · Fashion · Events",
    description:
      "Elegant italic name with rose/blush header. Star ratings for skills.",
    badge: "New ✨",
    colors: ["#F43F5E", "#FFF1F2"],
    category: "Creative",
  },
  {
    id: "tech_startup",
    name: "Tech Startup",
    tagline: "Software · Startups · IT",
    description:
      "Clean flat design with blue headers. Colorful skill chips. Projects with tech stack tags.",
    badge: "New ✨",
    colors: ["#1E40AF", "#DBEAFE"],
    category: "Modern",
  },
  {
    id: "purple_majestic",
    name: "Purple Majestic",
    tagline: "Creative · Premium · Executive",
    description:
      "Deep purple sidebar with dot-rated skills, language bars. White main with timeline experience.",
    badge: "Premium ✨",
    colors: ["#6B21A8", "#faf5ff"],
    category: "Executive",
  },
  {
    id: "crimson_elite",
    name: "Crimson Elite",
    tagline: "Executive · Business",
    description:
      "Rich crimson header, dark gray sidebar with progress bars, white main content.",
    badge: "Premium ✨",
    colors: ["#DC2626", "#1F2937"],
    category: "Executive",
  },
  {
    id: "teal_professional",
    name: "Teal Professional",
    tagline: "Healthcare · Corporate",
    description:
      "Teal top banner with skill chips row. Three-column body for modern corporate look.",
    badge: "New ✨",
    colors: ["#0F766E", "#f0fdfa"],
    category: "Modern",
  },
  {
    id: "ocean_blue_modern",
    name: "Ocean Blue Modern",
    tagline: "Tech · Navy · Modern",
    description:
      "Navy gradient sidebar with circular profile, blue progress bars. Modern diagonal-cut design.",
    badge: "New ✨",
    colors: ["#1E3A5F", "#ffffff"],
    category: "Modern",
  },
  {
    id: "golden_premium",
    name: "Golden Premium",
    tagline: "Luxury · Executive · Banking",
    description:
      "Black header with gold name highlights. Black sidebar with gold icons and bars.",
    badge: "Luxury ✨",
    colors: ["#111827", "#F59E0B"],
    category: "Executive",
  },
  {
    id: "mint_fresh_new",
    name: "Mint Fresh Pro",
    tagline: "Tech · Creative · Modern",
    description:
      "Mint green sidebar with geometric accents. Percentage-based skill bars.",
    badge: "New ✨",
    colors: ["#10B981", "#ecfdf5"],
    category: "Modern",
  },
  {
    id: "chocolate_brown",
    name: "Chocolate Brown",
    tagline: "Traditional · Professional",
    description:
      "Warm brown header with cream contact bar. Skills grid row. Timeline experience.",
    badge: "New ✨",
    colors: ["#78350F", "#fef3c7"],
    category: "Academic",
  },
  {
    id: "indigo_modern_new",
    name: "Indigo Sidebar Pro",
    tagline: "Product · UX · Creative",
    description:
      "Indigo sidebar with profile photo, language flag-chips. Experience timeline.",
    badge: "New ✨",
    colors: ["#4338CA", "#eef2ff"],
    category: "Modern",
  },
  {
    id: "coral_creative",
    name: "Coral Creative",
    tagline: "Design · Creative · Freelance",
    description:
      "Coral header with zigzag divider. Hexagonal skill badges. Experience as bordered cards.",
    badge: "Creative ✨",
    colors: ["#F97316", "#fff7f3"],
    category: "Creative",
  },
  {
    id: "slate_gray",
    name: "Slate Gray Pro",
    tagline: "Corporate · Finance · Law",
    description:
      "Slate gray sidebar with fill-bars, white main. Highly structured and conservative.",
    badge: "New ✨",
    colors: ["#334155", "#f8fafc"],
    category: "Executive",
  },
  {
    id: "elegant_black",
    name: "Elegant Black",
    tagline: "Luxury · Executive · Premium",
    description:
      "Matte black header, gold accent line, slate sidebar. Sophisticated luxury design.",
    badge: "Luxury ✨",
    colors: ["#0F172A", "#D97706"],
    category: "Executive",
  },
  {
    id: "violet_gradient",
    name: "Violet Gradient",
    tagline: "Tech · Creative · Trendy",
    description:
      "Violet to indigo gradient sidebar with white progress bars. Trendy and modern.",
    badge: "Trending ✨",
    colors: ["#7C3AED", "#4F46E5"],
    category: "Creative",
  },
  {
    id: "peacock_blue",
    name: "Peacock Blue",
    tagline: "Corporate · Professional",
    description:
      "Peacock blue header with horizontal contact bar. Two-column body with skill bars.",
    badge: "New ✨",
    colors: ["#0369A1", "#075985"],
    category: "Modern",
  },
  {
    id: "warm_terra",
    name: "Warm Terra",
    tagline: "Architecture · Design · NGO",
    description:
      "Terracotta sidebar with warm earth tones. Timeline experience dots.",
    badge: "New ✨",
    colors: ["#C2410C", "#fff7ed"],
    category: "Creative",
  },
  {
    id: "sapphire_executive",
    name: "Sapphire Executive",
    tagline: "Executive · Leadership · C-Suite",
    description:
      "Deep sapphire top band, 3-column info bar. Blue heading bars for sections.",
    badge: "Executive ✨",
    colors: ["#1D4ED8", "#dbeafe"],
    category: "Executive",
  },
  // Professional inspired templates
  {
    id: "canva_blue_wave",
    name: "Blue Wave Professional",
    tagline: "Corporate · Modern · Professional",
    description:
      "Bold blue wave header with white content area. Clean professional layout with sidebar education and timeline experience.",
    badge: "Professional ✨",
    colors: ["#1a56db", "#e8f0fe"],
    category: "Professional",
  },
  {
    id: "canva_dark_yellow",
    name: "Dark Gold Professional",
    tagline: "Executive · Premium · Professional",
    description:
      "Dark background with golden yellow accents. Luxurious professional executive design with dot-rated skills.",
    badge: "Professional ✨",
    colors: ["#1a1a1a", "#f59e0b"],
    category: "Professional",
  },
  {
    id: "canva_dark_navy",
    name: "Dark Navy Professional",
    tagline: "Professional · Navy · Elegant",
    description:
      "Deep navy professional layout with crisp white typography and two-column body. Commanding and authoritative.",
    badge: "Professional ✨",
    colors: ["#0f172a", "#38bdf8"],
    category: "Professional",
  },
  {
    id: "canva_crimson_pro",
    name: "Crimson Professional",
    tagline: "Bold · Creative · Professional",
    description:
      "Striking crimson sidebar with clean white body. Professional-quality bold template for all industries.",
    badge: "Professional ✨",
    colors: ["#dc2626", "#fff1f2"],
    category: "Professional",
  },
  {
    id: "canva_emerald_pro",
    name: "Emerald Professional",
    tagline: "Healthcare · Finance · Professional",
    description:
      "Rich emerald green professional layout with sidebar. Fresh, modern, and sophisticated.",
    badge: "Professional ✨",
    colors: ["#059669", "#ecfdf5"],
    category: "Professional",
  },
  {
    id: "canva_royal_purple",
    name: "Royal Purple Professional",
    tagline: "Creative · Premium · Professional",
    description:
      "Royal purple professional design with white content area. Elegant and creative for all industries.",
    badge: "Professional ✨",
    colors: ["#7c3aed", "#f5f3ff"],
    category: "Professional",
  },
  {
    id: "canva_orange_spark",
    name: "Orange Spark Professional",
    tagline: "Marketing · Startup · Professional",
    description:
      "Vibrant orange spark professional template. Energetic and attention-grabbing for creative roles.",
    badge: "Professional ✨",
    colors: ["#ea580c", "#fff7ed"],
    category: "Professional",
  },
  {
    id: "canva_golden_executive",
    name: "Golden Executive Professional",
    tagline: "Luxury · Banking · Professional",
    description:
      "Black and gold professional luxury template. Sophisticated and prestigious for senior executives.",
    badge: "Professional ✨",
    colors: ["#111827", "#d97706"],
    category: "Professional",
  },
  {
    id: "canva_azure_fresh",
    name: "Azure Fresh Professional",
    tagline: "Tech · Corporate · Professional",
    description:
      "Fresh azure professional layout with clean sidebar. Modern and professional for tech and corporate.",
    badge: "Professional ✨",
    colors: ["#0284c7", "#e0f2fe"],
    category: "Professional",
  },
  {
    id: "canva_forest_green",
    name: "Forest Green Professional",
    tagline: "Nature · Environment · Professional",
    description:
      "Deep forest green professional design with leaf-inspired accents. Eco-conscious and professional.",
    badge: "Professional ✨",
    colors: ["#166534", "#f0fdf4"],
    category: "Professional",
  },
  {
    id: "canva_midnight_black",
    name: "Midnight Black Professional",
    tagline: "Dark · Premium · Professional",
    description:
      "Midnight black professional dark mode template with silver accents. Sophisticated and bold.",
    badge: "Professional ✨",
    colors: ["#0a0a0a", "#6b7280"],
    category: "Professional",
  },
  {
    id: "canva_coral_modern",
    name: "Coral Modern Professional",
    tagline: "Creative · Fashion · Professional",
    description:
      "Coral gradient professional modern design. Trendy and vibrant for creative professionals.",
    badge: "Professional ✨",
    colors: ["#f43f5e", "#ffe4e6"],
    category: "Professional",
  },
];

function ColorSwatch({
  colors,
  selected,
}: { colors: string[]; selected: boolean }) {
  return (
    <div className="w-16 shrink-0 border-r border-border relative overflow-hidden rounded-l-md">
      <div className="w-full h-full flex flex-col min-h-[90px]">
        <div className="flex-1" style={{ background: colors[0] }} />
        <div className="flex-1" style={{ background: colors[1] }} />
      </div>
      {selected && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.4)" }}
        >
          <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
            <Check className="w-3 h-3 text-accent-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function TemplatesPage() {
  const {
    selectedTemplate,
    setSelectedTemplate,
    currentResume,
    currentResumeTitle,
    currentResumeId,
  } = useResumeStore();
  const { createResume, updateResume } = useResumeBackend();
  const [saving, setSaving] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filteredTemplates =
    activeFilter === "All"
      ? templates
      : templates.filter((t) => t.category === activeFilter);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (currentResumeId) {
        await updateResume(
          currentResumeId,
          currentResumeTitle,
          selectedTemplate,
          currentResume,
        );
      } else {
        await createResume(currentResumeTitle, selectedTemplate, currentResume);
      }
      toast.success("Resume saved!", {
        description: "Your work has been saved.",
        duration: 4000,
      });
    } catch {
      toast.error("Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  Choose Your <span className="text-accent">Template</span>
                </h1>
                <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground max-w-lg">
                  {templates.length} professionally designed layouts. Select
                  one, preview live, and export your resume instantly.
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="sm:hidden touch-manipulation"
                      data-ocid="preview-sheet-trigger"
                    >
                      <Eye className="w-4 h-4 mr-1.5" />
                      Preview
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="h-[85vh] p-0">
                    <SheetHeader className="px-4 py-3 border-b border-border">
                      <SheetTitle className="font-display">
                        Resume Preview
                      </SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-full p-4">
                      <ResumePreview />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleSave}
                  disabled={saving}
                  data-ocid="save-resume-btn"
                  className="transition-smooth touch-manipulation"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  {saving ? "Saving…" : "Save Work"}
                </Button>
              </div>
            </div>

            {/* Filter tabs — horizontally scrollable on mobile */}
            <div
              className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1"
              data-ocid="template-filters"
            >
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={[
                    "px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-smooth border whitespace-nowrap shrink-0 min-h-[34px] touch-manipulation",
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
                          : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-primary",
                  ].join(" ")}
                  data-ocid={`filter-${cat.toLowerCase().replace(" ", "-")}`}
                >
                  {cat}
                  {cat !== "All" && (
                    <span className="ml-1 text-xs opacity-70">
                      ({templates.filter((t) => t.category === cat).length})
                    </span>
                  )}
                </button>
              ))}
              <span className="ml-auto text-xs text-muted-foreground hidden sm:block shrink-0">
                Showing {filteredTemplates.length} templates
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Template list */}
            <div className="lg:w-[500px] xl:w-[560px] shrink-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {filteredTemplates.map(
                  ({ id, name, tagline, description, badge, colors }, i) => (
                    <motion.div
                      key={id}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: Math.min(i * 0.03, 0.4) }}
                    >
                      <Card
                        className={[
                          "overflow-hidden cursor-pointer transition-smooth hover:shadow-elevated",
                          selectedTemplate === id
                            ? "ring-2 ring-accent shadow-elevated"
                            : "shadow-card hover:ring-1 hover:ring-primary/30",
                        ].join(" ")}
                        onClick={() => setSelectedTemplate(id)}
                        data-ocid={`template-card-${id}`}
                      >
                        <div className="flex gap-0">
                          <ColorSwatch
                            colors={colors}
                            selected={selectedTemplate === id}
                          />

                          <div className="flex-1 p-3.5 min-w-0">
                            <div className="flex items-start justify-between gap-1 mb-0.5">
                              <h3 className="font-display font-semibold text-foreground text-sm leading-tight">
                                {name}
                              </h3>
                              {badge && (
                                <Badge
                                  variant="secondary"
                                  className="shrink-0 text-[10px] px-1.5 py-0 h-5 bg-accent/10 text-accent border-accent/20"
                                >
                                  <Star className="w-2.5 h-2.5 mr-0.5" />
                                  {badge}
                                </Badge>
                              )}
                            </div>
                            <span className="text-[11px] text-muted-foreground font-medium">
                              {tagline}
                            </span>
                            <p className="text-xs text-muted-foreground leading-relaxed mt-1 mb-2.5 line-clamp-2">
                              {description}
                            </p>
                            <div className="flex gap-2">
                              <Button
                                type="button"
                                variant={
                                  selectedTemplate === id
                                    ? "default"
                                    : "outline"
                                }
                                size="sm"
                                className="transition-smooth text-xs h-7 px-3"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTemplate(id);
                                }}
                                data-ocid={`template-select-${id}`}
                              >
                                {selectedTemplate === id
                                  ? "Selected ✓"
                                  : "Use Template"}
                              </Button>
                              <Link to="/create">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="text-xs h-7 px-3 transition-smooth"
                                >
                                  Edit CV
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ),
                )}
              </div>
            </div>

            {/* Live preview panel */}
            <div className="hidden lg:flex flex-1 flex-col min-w-0">
              <div className="sticky top-20 space-y-4">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Live Preview
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full capitalize font-medium">
                      {templates.find((t) => t.id === selectedTemplate)?.name ??
                        selectedTemplate}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleSave}
                      disabled={saving}
                      data-ocid="save-resume-sidebar-btn"
                      className="transition-smooth"
                    >
                      <Save className="w-3.5 h-3.5 mr-1.5" />
                      {saving ? "Saving…" : "Save Work"}
                    </Button>
                  </div>
                </div>
                <motion.div
                  key={selectedTemplate}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl overflow-hidden border border-border shadow-elevated bg-muted/10"
                  style={{ height: "560px" }}
                >
                  <ScrollArea className="h-full">
                    <ResumePreview />
                  </ScrollArea>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
