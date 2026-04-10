import type { ResumeData, TemplateId } from "../types/resume";
import TemplateClassic from "./TemplateClassic";
import TemplateMinimal from "./TemplateMinimal";
import TemplateModern from "./TemplateModern";
import AcademicResearch from "./templates/AcademicResearch";
import AmberWarm from "./templates/AmberWarm";
import ArchitectDesign from "./templates/ArchitectDesign";
import AzureClean from "./templates/AzureClean";
import AzureTimeline from "./templates/AzureTimeline";
import BerlinModern from "./templates/BerlinModern";
import BlueGrayPro from "./templates/BlueGrayPro";
import BlueWaveSignature from "./templates/BlueWaveSignature";
import BoldCrimson from "./templates/BoldCrimson";
import BoutiqueStyle from "./templates/BoutiqueStyle";
import BrownClassic from "./templates/BrownClassic";
import BurgundyClassic from "./templates/BurgundyClassic";
import CanvaAzureFresh from "./templates/CanvaAzureFresh";
import CanvaBlueWave from "./templates/CanvaBlueWave";
import CanvaCoralModern from "./templates/CanvaCoralModern";
import CanvaCrimsonPro from "./templates/CanvaCrimsonPro";
import CanvaDarkNavy from "./templates/CanvaDarkNavy";
import CanvaDarkYellow from "./templates/CanvaDarkYellow";
import CanvaEmeraldPro from "./templates/CanvaEmeraldPro";
import CanvaForestGreen from "./templates/CanvaForestGreen";
import CanvaGoldenExecutive from "./templates/CanvaGoldenExecutive";
import CanvaMidnightBlack from "./templates/CanvaMidnightBlack";
import CanvaOrangeSpark from "./templates/CanvaOrangeSpark";
import CanvaRoyalPurple from "./templates/CanvaRoyalPurple";
import CarbonDark from "./templates/CarbonDark";
import CharcoalCard from "./templates/CharcoalCard";
import CharcoalModern from "./templates/CharcoalModern";
import ChocolateBrown from "./templates/ChocolateBrown";
import CobaltBlue from "./templates/CobaltBlue";
import CopperBusiness from "./templates/CopperBusiness";
import CopperLuxe from "./templates/CopperLuxe";
import CoralCreative from "./templates/CoralCreative";
import CoralModern from "./templates/CoralModern";
import CorporateBlue from "./templates/CorporateBlue";
import CreamElegant from "./templates/CreamElegant";
import CrimsonBold from "./templates/CrimsonBold";
import CrimsonElite from "./templates/CrimsonElite";
import CyanTech from "./templates/CyanTech";
import DarkElegance from "./templates/DarkElegance";
import DarkPurplePro from "./templates/DarkPurplePro";
import DarkTealCard from "./templates/DarkTealCard";
import DarkYellowSignature from "./templates/DarkYellowSignature";
import DeepOcean from "./templates/DeepOcean";
import DeepRedBold from "./templates/DeepRedBold";
import DubaiLuxury from "./templates/DubaiLuxury";
import EducatorClassic from "./templates/EducatorClassic";
import ElectricBlue from "./templates/ElectricBlue";
import ElegantBlack from "./templates/ElegantBlack";
import EmeraldElegant from "./templates/EmeraldElegant";
import EngineerBlueprint from "./templates/EngineerBlueprint";
import ExecutiveNavy from "./templates/ExecutiveNavy";
import ForestGreen from "./templates/ForestGreen";
import ForestSidebar from "./templates/ForestSidebar";
import FreelancerPortfolio from "./templates/FreelancerPortfolio";
import FreshLime from "./templates/FreshLime";
import GoldExecutive from "./templates/GoldExecutive";
import GoldenAcademic from "./templates/GoldenAcademic";
import GoldenPremium from "./templates/GoldenPremium";
import GraduateFresh from "./templates/GraduateFresh";
import GraphiteModern from "./templates/GraphiteModern";
import GreenMinimal from "./templates/GreenMinimal";
import HRExecutive from "./templates/HRExecutive";
import HotPinkCreative from "./templates/HotPinkCreative";
import IndigoModern from "./templates/IndigoModern";
import IndigoModernNew from "./templates/IndigoModernNew";
import InkBlack from "./templates/InkBlack";
import LavenderClean from "./templates/LavenderClean";
import LegalProfessional from "./templates/LegalProfessional";
import LondonFinance from "./templates/LondonFinance";
import MagentaCreative from "./templates/MagentaCreative";
import MarketingVibrant from "./templates/MarketingVibrant";
import MedicalPro from "./templates/MedicalPro";
import MidnightBlue from "./templates/MidnightBlue";
import MintFresh from "./templates/MintFresh";
import MintFreshNew from "./templates/MintFreshNew";
import NavySplit from "./templates/NavySplit";
import NavyTimeline from "./templates/NavyTimeline";
import NavyTwoColSignature from "./templates/NavyTwoColSignature";
import NeonCyberpunk from "./templates/NeonCyberpunk";
import NewYorkCreative from "./templates/NewYorkCreative";
import OceanBlue from "./templates/OceanBlue";
import OceanBlueModern from "./templates/OceanBlueModern";
import OliveExecutive from "./templates/OliveExecutive";
import ParisFashion from "./templates/ParisFashion";
import PeacockBlue from "./templates/PeacockBlue";
import PhotoSidebar from "./templates/PhotoSidebar";
import PineGreen from "./templates/PineGreen";
import PinkModern from "./templates/PinkModern";
import PlumSidebar from "./templates/PlumSidebar";
import PurpleMajestic from "./templates/PurpleMajestic";
import PurpleProfessional from "./templates/PurpleProfessional";
import RoseGold from "./templates/RoseGold";
import RoyalPurple from "./templates/RoyalPurple";
import RoyalPurpleClassic from "./templates/RoyalPurpleClassic";
import RubyRed from "./templates/RubyRed";
import SageProfessional from "./templates/SageProfessional";
import SapphireExecutive from "./templates/SapphireExecutive";
import SeaGreenClean from "./templates/SeaGreenClean";
import SiliconValley from "./templates/SiliconValley";
import SlateGray from "./templates/SlateGray";
import SlateModern from "./templates/SlateModern";
import SlateTimeline from "./templates/SlateTimeline";
import SteelBlue from "./templates/SteelBlue";
import StoneGray from "./templates/StoneGray";
import SunriseGradient from "./templates/SunriseGradient";
import SunsetGradient from "./templates/SunsetGradient";
import TanClassic from "./templates/TanClassic";
import TealExecutive from "./templates/TealExecutive";
import TealProfessional from "./templates/TealProfessional";
import TechStartup from "./templates/TechStartup";
import Terracotta from "./templates/Terracotta";
import TokyoTech from "./templates/TokyoTech";
import TwoPaneModern from "./templates/TwoPaneModern";
import UltraMinimal from "./templates/UltraMinimal";
import VibrantOrange from "./templates/VibrantOrange";
import VioletCorporate from "./templates/VioletCorporate";
import VioletGradient from "./templates/VioletGradient";
import WarmOrange from "./templates/WarmOrange";
import WarmTerra from "./templates/WarmTerra";

export type TemplateComponentType = React.ComponentType<{
  data: ResumeData;
  isPrint?: boolean;
}>;

export const templateRegistry: Record<TemplateId, TemplateComponentType> = {
  // 3 Signature templates (user-provided designs) — at the top
  blue_wave_signature: BlueWaveSignature,
  dark_yellow_signature: DarkYellowSignature,
  navy_twocol_signature: NavyTwoColSignature,
  // Core templates
  classic: TemplateClassic,
  modern: TemplateModern,
  minimal: TemplateMinimal,
  executive_navy: ExecutiveNavy,
  corporate_blue: CorporateBlue,
  forest_green: ForestGreen,
  burgundy_classic: BurgundyClassic,
  slate_modern: SlateModern,
  purple_professional: PurpleProfessional,
  warm_orange: WarmOrange,
  teal_executive: TealExecutive,
  rose_gold: RoseGold,
  carbon_dark: CarbonDark,
  cobalt_blue: CobaltBlue,
  emerald_elegant: EmeraldElegant,
  crimson_bold: CrimsonBold,
  midnight_blue: MidnightBlue,
  copper_luxe: CopperLuxe,
  sage_professional: SageProfessional,
  indigo_modern: IndigoModern,
  stone_gray: StoneGray,
  violet_corporate: VioletCorporate,
  ocean_blue: OceanBlue,
  terracotta: Terracotta,
  charcoal_modern: CharcoalModern,
  steel_blue: SteelBlue,
  olive_executive: OliveExecutive,
  ruby_red: RubyRed,
  navy_timeline: NavyTimeline,
  plum_sidebar: PlumSidebar,
  green_minimal: GreenMinimal,
  gold_executive: GoldExecutive,
  dark_teal_card: DarkTealCard,
  coral_modern: CoralModern,
  slate_timeline: SlateTimeline,
  brown_classic: BrownClassic,
  cyan_tech: CyanTech,
  lavender_clean: LavenderClean,
  deep_red_bold: DeepRedBold,
  blue_gray_pro: BlueGrayPro,
  pine_green: PineGreen,
  amber_warm: AmberWarm,
  navy_split: NavySplit,
  magenta_creative: MagentaCreative,
  charcoal_card: CharcoalCard,
  sea_green_clean: SeaGreenClean,
  dark_purple_pro: DarkPurplePro,
  tan_classic: TanClassic,
  electric_blue: ElectricBlue,
  forest_sidebar: ForestSidebar,
  cream_elegant: CreamElegant,
  graphite_modern: GraphiteModern,
  bold_crimson: BoldCrimson,
  vibrant_orange: VibrantOrange,
  royal_purple: RoyalPurple,
  golden_academic: GoldenAcademic,
  hot_pink_creative: HotPinkCreative,
  deep_ocean: DeepOcean,
  sunset_gradient: SunsetGradient,
  mint_fresh: MintFresh,
  ink_black: InkBlack,
  azure_clean: AzureClean,
  // New professional templates
  berlin_modern: BerlinModern,
  tokyo_tech: TokyoTech,
  london_finance: LondonFinance,
  new_york_creative: NewYorkCreative,
  dubai_luxury: DubaiLuxury,
  paris_fashion: ParisFashion,
  silicon_valley: SiliconValley,
  medical_pro: MedicalPro,
  educator_classic: EducatorClassic,
  legal_professional: LegalProfessional,
  engineer_blueprint: EngineerBlueprint,
  marketing_vibrant: MarketingVibrant,
  hr_executive: HRExecutive,
  freelancer_portfolio: FreelancerPortfolio,
  graduate_fresh: GraduateFresh,
  // 15 stunning premium templates
  azure_timeline: AzureTimeline,
  neon_cyberpunk: NeonCyberpunk,
  royal_purple_classic: RoyalPurpleClassic,
  sunrise_gradient: SunriseGradient,
  dark_elegance: DarkElegance,
  fresh_lime: FreshLime,
  pink_modern: PinkModern,
  copper_business: CopperBusiness,
  ultra_minimal: UltraMinimal,
  photo_sidebar: PhotoSidebar,
  two_pane_modern: TwoPaneModern,
  academic_research: AcademicResearch,
  architect_design: ArchitectDesign,
  boutique_style: BoutiqueStyle,
  tech_startup: TechStartup,
  // 15 premium high-quality templates
  purple_majestic: PurpleMajestic,
  crimson_elite: CrimsonElite,
  teal_professional: TealProfessional,
  ocean_blue_modern: OceanBlueModern,
  golden_premium: GoldenPremium,
  mint_fresh_new: MintFreshNew,
  chocolate_brown: ChocolateBrown,
  indigo_modern_new: IndigoModernNew,
  coral_creative: CoralCreative,
  slate_gray: SlateGray,
  elegant_black: ElegantBlack,
  violet_gradient: VioletGradient,
  peacock_blue: PeacockBlue,
  warm_terra: WarmTerra,
  sapphire_executive: SapphireExecutive,
  // Professional premium templates
  canva_emerald_pro: CanvaEmeraldPro,
  canva_royal_purple: CanvaRoyalPurple,
  canva_orange_spark: CanvaOrangeSpark,
  canva_golden_executive: CanvaGoldenExecutive,
  canva_blue_wave: CanvaBlueWave,
  canva_dark_yellow: CanvaDarkYellow,
  canva_dark_navy: CanvaDarkNavy,
  canva_crimson_pro: CanvaCrimsonPro,
  canva_azure_fresh: CanvaAzureFresh,
  canva_forest_green: CanvaForestGreen,
  canva_midnight_black: CanvaMidnightBlack,
  canva_coral_modern: CanvaCoralModern,
};
