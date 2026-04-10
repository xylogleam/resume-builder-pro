import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { DownloadButton } from "../components/DownloadPanel";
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
  { label: "Template & Review", shortLabel: "Review" },
];

const TEMPLATES: {
  id: TemplateId;
  name: string;
  desc: string;
  icon: string;
}[] = [
  {
    id: "classic",
    name: "Classic Elegant",
    desc: "Traditional serif — great for corporate & government roles",
    icon: "🏛️",
  },
  {
    id: "modern",
    name: "Modern Minimalist",
    desc: "Two-column — perfect for tech & design professionals",
    icon: "⚡",
  },
  {
    id: "minimal",
    name: "Minimal Clean",
    desc: "Whitespace-focused — clean and simple",
    icon: "✦",
  },
  {
    id: "executive_navy",
    name: "Executive Navy",
    desc: "Deep navy + gold — commanding executive presence",
    icon: "👔",
  },
  {
    id: "corporate_blue",
    name: "Corporate Blue",
    desc: "Royal blue — professional and trustworthy",
    icon: "🔵",
  },
  {
    id: "forest_green",
    name: "Forest Green",
    desc: "Dark green + cream — organic and professional",
    icon: "🌿",
  },
  {
    id: "burgundy_classic",
    name: "Burgundy Classic",
    desc: "Wine red serif — distinguished and traditional",
    icon: "🍷",
  },
  {
    id: "slate_modern",
    name: "Slate Modern",
    desc: "Dark charcoal + electric blue — sharp tech aesthetic",
    icon: "💻",
  },
  {
    id: "purple_professional",
    name: "Purple Professional",
    desc: "Deep purple + lavender — creative yet polished",
    icon: "💜",
  },
  {
    id: "warm_orange",
    name: "Warm Orange",
    desc: "Burnt orange + sand — warm and inviting personality",
    icon: "🍊",
  },
  {
    id: "teal_executive",
    name: "Teal Executive",
    desc: "Dark teal + silver — professional and calming",
    icon: "🌊",
  },
  {
    id: "rose_gold",
    name: "Rose Gold",
    desc: "Blush pink + rose gold — sophisticated and elegant",
    icon: "🌸",
  },
  {
    id: "carbon_dark",
    name: "Carbon Dark",
    desc: "Near-black + cyan — sleek developer aesthetic",
    icon: "⚫",
  },
  {
    id: "cobalt_blue",
    name: "Cobalt Blue",
    desc: "Cobalt + orange — bold contrast for sales professionals",
    icon: "🔷",
  },
  {
    id: "emerald_elegant",
    name: "Emerald Elegant",
    desc: "Emerald green + white — clean and sophisticated",
    icon: "💎",
  },
  {
    id: "crimson_bold",
    name: "Crimson Bold",
    desc: "Crimson + dark gray — bold and attention-grabbing",
    icon: "🔴",
  },
  {
    id: "midnight_blue",
    name: "Midnight Blue",
    desc: "Midnight blue + gold — prestigious and authoritative",
    icon: "🌙",
  },
  {
    id: "copper_luxe",
    name: "Copper Luxe",
    desc: "Copper + dark chocolate — luxurious and distinctive",
    icon: "🥉",
  },
  {
    id: "sage_professional",
    name: "Sage Professional",
    desc: "Sage green + warm white — balanced and approachable",
    icon: "🌱",
  },
  {
    id: "indigo_modern",
    name: "Indigo Modern",
    desc: "Indigo + peach — modern and creative",
    icon: "🟣",
  },
  {
    id: "stone_gray",
    name: "Stone Gray",
    desc: "Warm gray + teal — industrial and reliable",
    icon: "🪨",
  },
  {
    id: "violet_corporate",
    name: "Violet Corporate",
    desc: "Violet + silver sidebar — innovative and corporate",
    icon: "🔮",
  },
  {
    id: "ocean_blue",
    name: "Ocean Blue",
    desc: "Ocean blue + seafoam gradient — expansive and refreshing",
    icon: "🌊",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    desc: "Terracotta + cream — warm and inviting",
    icon: "🏺",
  },
  {
    id: "charcoal_modern",
    name: "Charcoal Modern",
    desc: "Charcoal + yellow — bold and contemporary",
    icon: "⚡",
  },
  {
    id: "steel_blue",
    name: "Steel Blue",
    desc: "Steel blue + light gray — solid and dependable",
    icon: "🔩",
  },
  {
    id: "olive_executive",
    name: "Olive Executive",
    desc: "Olive + gold — earthy and distinguished",
    icon: "🫒",
  },
  {
    id: "ruby_red",
    name: "Ruby Red",
    desc: "Ruby red sidebar + dark navy — dramatic and striking",
    icon: "♦️",
  },
  {
    id: "navy_timeline",
    name: "Navy Timeline",
    desc: "Navy + timeline layout — clear progression and structure",
    icon: "📅",
  },
  {
    id: "plum_sidebar",
    name: "Plum Sidebar",
    desc: "Deep plum sidebar — structured and elegant",
    icon: "🟣",
  },
  {
    id: "green_minimal",
    name: "Green Minimal",
    desc: "Clean green minimal layout — fresh and professional",
    icon: "🍃",
  },
  {
    id: "gold_executive",
    name: "Gold Executive",
    desc: "Gold on dark chocolate — wealthy and authoritative",
    icon: "🥇",
  },
  {
    id: "dark_teal_card",
    name: "Dark Teal Card",
    desc: "Dark teal with card blocks — clean and structured",
    icon: "🃏",
  },
  {
    id: "coral_modern",
    name: "Coral Modern",
    desc: "Coral gradient — vibrant and engaging",
    icon: "🪸",
  },
  {
    id: "slate_timeline",
    name: "Slate Timeline",
    desc: "Slate gray timeline — methodical and clear",
    icon: "📊",
  },
  {
    id: "brown_classic",
    name: "Brown Classic",
    desc: "Brown serif centered — trustworthy and formal",
    icon: "🤎",
  },
  {
    id: "cyan_tech",
    name: "Cyan Tech",
    desc: "Dark + cyan — hacker aesthetic meets professionalism",
    icon: "🖥️",
  },
  {
    id: "lavender_clean",
    name: "Lavender Clean",
    desc: "Lavender + white — calm and approachable",
    icon: "💐",
  },
  {
    id: "deep_red_bold",
    name: "Deep Red Bold",
    desc: "Deep red bold header — energetic and powerful",
    icon: "❤️‍🔥",
  },
  {
    id: "blue_gray_pro",
    name: "Blue Gray Pro",
    desc: "Blue-gray palette — reliable and stable",
    icon: "🔵",
  },
  {
    id: "pine_green",
    name: "Pine Green",
    desc: "Pine green card layout — natural and trustworthy",
    icon: "🌲",
  },
  {
    id: "amber_warm",
    name: "Amber Warm",
    desc: "Warm amber serif — approachable and knowledgeable",
    icon: "🟡",
  },
  {
    id: "navy_split",
    name: "Navy Split",
    desc: "Split navy header layout — strategic and structured",
    icon: "📐",
  },
  {
    id: "magenta_creative",
    name: "Magenta Creative",
    desc: "Magenta gradient — bold creative statement",
    icon: "💗",
  },
  {
    id: "charcoal_card",
    name: "Charcoal Card",
    desc: "Full dark mode + card blocks — technical and modern",
    icon: "🌑",
  },
  {
    id: "sea_green_clean",
    name: "Sea Green Clean",
    desc: "Sea green + clean white — fresh and professional",
    icon: "🐢",
  },
  {
    id: "dark_purple_pro",
    name: "Dark Purple Pro",
    desc: "Full dark purple mode — bold and immersive",
    icon: "🔮",
  },
  {
    id: "tan_classic",
    name: "Tan Classic",
    desc: "Warm tan serif centered — historical and distinguished",
    icon: "📜",
  },
  {
    id: "electric_blue",
    name: "Electric Blue",
    desc: "Electric blue gradient header — dynamic and modern",
    icon: "⚡",
  },
  {
    id: "forest_sidebar",
    name: "Forest Sidebar",
    desc: "Forest green sidebar — grounded and organized",
    icon: "🌳",
  },
  {
    id: "cream_elegant",
    name: "Cream Elegant",
    desc: "Cream serif with ornamental dividers — refined and literary",
    icon: "📖",
  },
  {
    id: "graphite_modern",
    name: "Graphite Modern",
    desc: "Graphite header + clean body — structured and precise",
    icon: "✏️",
  },
  // New vibrant templates
  {
    id: "bold_crimson",
    name: "Bold Crimson",
    desc: "Crimson red header — powerful and commanding",
    icon: "🔥",
  },
  {
    id: "vibrant_orange",
    name: "Vibrant Orange",
    desc: "Orange gradient header — energetic and dynamic",
    icon: "🟠",
  },
  {
    id: "royal_purple",
    name: "Royal Purple",
    desc: "Purple gradient — regal and sophisticated",
    icon: "👑",
  },
  {
    id: "golden_academic",
    name: "Golden Academic",
    desc: "Dark + gold accent — prestigious and scholarly",
    icon: "🏆",
  },
  {
    id: "hot_pink_creative",
    name: "Hot Pink Creative",
    desc: "Magenta-pink gradient — bold creative personality",
    icon: "💅",
  },
  {
    id: "deep_ocean",
    name: "Deep Ocean",
    desc: "Dark ocean sidebar + cyan accents — technical depth",
    icon: "🌊",
  },
  {
    id: "sunset_gradient",
    name: "Sunset Gradient",
    desc: "Orange-red sunset gradient — vibrant and memorable",
    icon: "🌅",
  },
  {
    id: "mint_fresh",
    name: "Mint Fresh",
    desc: "Emerald green header — fresh and professional",
    icon: "🍀",
  },
  {
    id: "ink_black",
    name: "Ink Black",
    desc: "Near-black + lime accent — edgy developer look",
    icon: "🖤",
  },
  {
    id: "azure_clean",
    name: "Azure Clean",
    desc: "Azure blue centered — clean and corporate",
    icon: "💙",
  },
];

// Validation helpers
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
    toast.success("Resume saved! Redirecting to templates…");
    setTimeout(() => {
      navigate({ to: "/templates" });
    }, 600);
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
        <ReviewStep
          template={selectedTemplate}
          onTemplateChange={setSelectedTemplate}
          autoSaveStatus={autoSaveStatus}
          lastSaved={lastSaved}
        />
      )}
    </MultiStepForm>
  );
}

// ---- Review / Template Step ----
function ReviewStep({
  template,
  onTemplateChange,
  autoSaveStatus,
  lastSaved,
}: {
  template: TemplateId;
  onTemplateChange: (t: TemplateId) => void;
  autoSaveStatus: string;
  lastSaved: Date | null;
}) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-5">
      <Card className="p-5 shadow-card">
        <h3 className="font-display font-semibold text-foreground mb-4 text-lg">
          Choose Your Template
        </h3>
        <div className="flex flex-col gap-3">
          {TEMPLATES.map(({ id, name, desc, icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onTemplateChange(id)}
              data-ocid={`review-template-${id}`}
              className={[
                "flex items-center gap-4 p-4 rounded-xl border transition-smooth text-left group",
                template === id
                  ? "border-accent bg-accent/5 shadow-card"
                  : "border-border hover:border-muted-foreground hover:bg-muted/30",
              ].join(" ")}
            >
              <div
                className={[
                  "w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 transition-smooth",
                  template === id
                    ? "bg-accent/20"
                    : "bg-muted group-hover:bg-accent/10",
                ].join(" ")}
              >
                {icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">{name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
              <div
                className={[
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-smooth",
                  template === id
                    ? "border-accent bg-accent"
                    : "border-muted-foreground",
                ].join(" ")}
              >
                {template === id && (
                  <Check className="w-3 h-3 text-accent-foreground" />
                )}
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Summary */}
      <Card className="p-5 bg-accent/5 border-accent/20 shadow-card">
        <h3 className="font-display font-semibold text-foreground mb-3">
          Resume Ready
        </h3>
        <p className="text-sm text-muted-foreground mb-3">
          Your resume is saved. Go to the <strong>Templates</strong> page to
          preview your resume with your chosen template.
        </p>
        <div className="flex items-center gap-2">
          {autoSaveStatus === "saved" && lastSaved && (
            <Badge variant="secondary" className="gap-1 text-xs">
              <Check className="w-3 h-3" />
              All changes saved
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            Template: {TEMPLATES.find((t) => t.id === template)?.name}
          </Badge>
        </div>
      </Card>

      {/* Quick actions */}
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          className="flex-1 gap-2 transition-smooth"
          onClick={() => navigate({ to: "/saved" })}
          data-ocid="review-goto-saved-btn"
        >
          View Saved Resumes
        </Button>
        <Button
          type="button"
          variant="outline"
          className="flex-1 gap-2 transition-smooth"
          onClick={() => navigate({ to: "/templates" })}
          data-ocid="review-goto-templates-btn"
        >
          Browse Templates
        </Button>
      </div>

      {/* Download CV — prominently placed in the final step */}
      <Card className="p-6 flex flex-col items-center gap-3 border-red-200 bg-red-50/40 dark:bg-red-950/10 dark:border-red-900/40 shadow-card">
        <p className="text-sm text-muted-foreground text-center">
          Your CV is ready! Click the button below to download it as a PDF.
        </p>
        <DownloadButton size="lg" />
        <p className="text-xs text-muted-foreground text-center">
          Your browser will open a "Save as PDF" dialog. Works on Android, iOS,
          and Desktop.
        </p>
      </Card>
    </div>
  );
}
