import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Old Town Lewisville and the Lake Lewisville area?",
  answer:
    "Yes. Old Town Lewisville (75057), Lakeside (75067), Vista Ridge (75067), Castle Hills (75056), and the Hebron 121 Station area (75067) are all served. Mobile setup works around Old Town Lewisville, residential subdivisions near Lake Lewisville, the Vista Ridge Mall area, and neighborhoods on both sides of I-35E. Most Lewisville addresses fall within standard mobile coverage.",
};

export const lewisvilleCity: LocationPageProps = {
  slug: "lewisville",
  name: "Lewisville",
  heroSubtitle: `Cracked or shattered windshield in Lewisville? Call ${PHONE} and we will connect you with a vetted local Lewisville auto glass operator. Mobile service across Old Town Lewisville, the Lake Lewisville area, and the rest of Lewisville — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Old Town Lewisville",
    "Lakeside",
    "Vista Ridge",
    "Castle Hills",
    "Highland Village (south edge)",
    "Hebron 121 Station",
  ],
  highways: [
    "I-35E (Stemmons Freeway)",
    "Sam Rayburn Tollway (SH-121)",
    "FM 1171 (Main Street)",
    "FM 3040 (Round Grove Road)",
  ],
  zipCodes: ["75056", "75057", "75067", "75077"],
  intro: [
    "Lewisville sits at the intersection of I-35E (Stemmons Freeway) and the Sam Rayburn Tollway (SH-121), with FM 1171 (Main Street) running east-west across the older core and FM 3040 (Round Grove Road) carrying traffic between Old Town and Castle Hills. The combination of heavy north-south truck traffic on I-35E, lake-bound recreational traffic on weekends, and the constant SH-121 commuter flow between Lewisville and Plano produces some of the steadiest road-debris exposure anywhere on the north metroplex perimeter.",
    `Hail season runs from March through June in North Texas, and Lewisville sits in an active hail corridor that catches storms tracking east off Denton County — a single supercell can damage windshields across Vista Ridge and the Lake Lewisville neighborhoods in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. The combination keeps demand steady for both mobile chip repair and full windshield replacement, with insurance-assisted and cash-pay options both common across the Lewisville market. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on I-35E heading toward Denton to a windshield shattered after a North Texas hailstorm rolling in off Lake Lewisville, the Lewisville operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Lewisville, TX — Old Town Lewisville, Lakeside, Vista Ridge, Castle Hills. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const lewisvilleFaqs = buildCityFaqs("Lewisville", customFaq);
