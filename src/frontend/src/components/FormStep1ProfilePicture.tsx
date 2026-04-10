import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Camera, SkipForward, User, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

interface Props {
  profilePictureUrl: string;
  onChange: (url: string) => void;
  onSkip: () => void;
}

export default function FormStep1ProfilePicture({
  profilePictureUrl,
  onChange,
  onSkip,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") onChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    onChange("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-8 shadow-card flex flex-col items-center gap-6">
          {/* Avatar Preview */}
          <div className="relative">
            <button
              type="button"
              className="w-32 h-32 rounded-full bg-muted border-4 border-border overflow-hidden flex items-center justify-center cursor-pointer hover:border-accent transition-smooth group"
              onClick={() => inputRef.current?.click()}
              data-ocid="profile-pic-avatar"
              aria-label="Click to upload profile picture"
            >
              {profilePictureUrl ? (
                <img
                  src={profilePictureUrl}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground group-hover:text-accent transition-smooth">
                  <User className="w-10 h-10" />
                  <span className="text-xs font-medium">Upload Photo</span>
                </div>
              )}
            </button>
            {profilePictureUrl && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center shadow-card hover:opacity-80 transition-smooth"
                aria-label="Remove profile picture"
                data-ocid="profile-pic-clear"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="text-center">
            <p className="text-sm font-medium text-foreground">
              {profilePictureUrl
                ? "Looking great!"
                : "Add a professional photo"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              JPG, PNG or WebP — max 5MB. This is optional.
            </p>
          </div>

          {/* Hidden input */}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            data-ocid="profile-pic-input"
            aria-label="Profile picture file input"
          />

          <div className="flex items-center gap-3 w-full max-w-xs">
            <Button
              type="button"
              variant="outline"
              className="flex-1 gap-2 transition-smooth"
              onClick={() => inputRef.current?.click()}
              data-ocid="profile-pic-upload-btn"
            >
              <Camera className="w-4 h-4" />
              {profilePictureUrl ? "Change Photo" : "Choose Photo"}
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Skip option */}
      {!profilePictureUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <button
            type="button"
            onClick={onSkip}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="profile-pic-skip-btn"
          >
            <SkipForward className="w-3.5 h-3.5" />
            Skip for now
          </button>
        </motion.div>
      )}

      {/* Tips */}
      <Card className="p-4 bg-accent/5 border-accent/20 shadow-card">
        <Label className="text-xs font-semibold text-accent uppercase tracking-wider">
          Pro Tips
        </Label>
        <ul className="mt-2 space-y-1">
          {[
            "Use a recent, clear headshot with neutral background",
            "Professional attire helps create a strong first impression",
            "Square or portrait-oriented photos work best",
          ].map((tip) => (
            <li
              key={tip}
              className="text-xs text-muted-foreground flex gap-1.5"
            >
              <span className="text-accent mt-0.5">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
