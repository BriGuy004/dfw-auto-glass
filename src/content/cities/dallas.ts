import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service downtown Dallas?",
  answer:
    "Yes. Downtown ZIP codes 75201 and 75202, Uptown 75204, and the broader urban core are all served. Mobile setup works in office parking garages, condo lots, and on-street parking where the spot is safe and reasonably level. Common downtown bookings are at office parking decks, residential condo garages, and the West End.",
};

export const dallasCity: LocationPageProps = {
  slug: "dallas",
  name: "Dallas",
  heroSubtitle: `Cracked or shattered windshield in Dallas? Call ${PHONE} and we will connect you with a vetted local Dallas auto glass operator. Mobile service at your home, office, or driveway — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Downtown",
    "Uptown",
    "Deep Ellum",
    "Bishop Arts",
    "Lakewood",
    "Oak Cliff",
    "Preston Hollow",
    "North Dallas",
    "East Dallas",
    "Trinity Groves",
    "Lower Greenville",
    "M Streets",
  ],
  highways: [
    "Dallas North Tollway",
    "US-75 (Central Expressway)",
    "I-30",
    "I-35E",
    "LBJ (I-635)",
    "Sam Rayburn Tollway",
  ],
  zipCodes: [
    "75201",
    "75202",
    "75204",
    "75206",
    "75214",
    "75218",
    "75219",
    "75225",
    "75230",
    "75240",
  ],
  intro: [
    "Dallas sits where the Dallas North Tollway meets I-30, I-35E, and US-75 (Central Expressway), with LBJ (I-635) wrapping the north side and Woodall Rodgers cutting through downtown. That combination of high-traffic interstates, gravel-haul trucks moving construction material on US-75 and I-35E, and constant freight movement on I-30 creates steady exposure to flying rocks and road debris — the everyday reason Dallas drivers end up needing windshield repair.",
    `Hail season runs from March through June in North Texas, and a single supercell can take out windshields across multiple Dallas neighborhoods in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Dallas market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a small rock chip on US-75 to a shattered windshield after a North Texas hailstorm, the Dallas operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  insuranceOpener:
    "In many cases, yes. Texas comprehensive auto policies often cover windshield repair and replacement, and many carriers offer a separate Auto Glass Endorsement that waives the deductible on chip repair. Coverage and deductible amounts depend on your specific policy, so it is smart to confirm with your insurer before assuming.",
  customFaq,
  metaDescription: `Mobile auto glass service in Dallas, TX — Uptown, Lakewood, Oak Cliff, North Dallas. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const dallasFaqs = buildCityFaqs("Dallas", customFaq);
