import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Las Colinas and Valley Ranch?",
  answer:
    "Yes. Las Colinas (75038, 75039), Valley Ranch (75063), Downtown Irving (75060), MacArthur Park (75061), and Hackberry Creek (75063) are all served. Mobile setup works at Las Colinas corporate parking decks, the Toyota Music Factory area, residential subdivisions throughout Valley Ranch, and on the south side near DFW Airport. Most Irving addresses fall within standard mobile coverage.",
};

export const irvingCity: LocationPageProps = {
  slug: "irving",
  name: "Irving",
  heroSubtitle: `Cracked or shattered windshield in Irving? Call ${PHONE} and we will connect you with a vetted local Irving auto glass operator. Mobile service across Las Colinas, Valley Ranch, and the rest of Irving — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Las Colinas",
    "Valley Ranch",
    "Downtown Irving",
    "MacArthur Park",
    "Hackberry Creek",
    "South Irving",
  ],
  highways: [
    "I-635 (LBJ Freeway)",
    "I-35E (Stemmons Freeway)",
    "SH-114",
    "President George Bush Turnpike",
  ],
  zipCodes: ["75038", "75039", "75060", "75061", "75062", "75063"],
  intro: [
    "Irving sits at the intersection of I-635 (LBJ Freeway), I-35E (Stemmons), and SH-114, with the President George Bush Turnpike cutting across the north end and DFW International Airport bordering the west side. That combination — LBJ freight, airport-bound traffic on SH-114, and constant construction along the SH-114 corridor through Las Colinas — produces some of the steadiest highway-debris exposure anywhere in DFW, which is why Irving drivers tend to see chip and crack damage as a recurring rather than one-time problem.",
    `Hail season runs from March through June in North Texas, and storms tracking east off I-35E can cluster damage across Las Colinas and Valley Ranch in a single afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Irving market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on SH-114 between Las Colinas and DFW Airport to a windshield shattered after a North Texas hailstorm, the Irving operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Irving, TX — Las Colinas, Valley Ranch, Downtown Irving, MacArthur Park. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const irvingFaqs = buildCityFaqs("Irving", customFaq);
