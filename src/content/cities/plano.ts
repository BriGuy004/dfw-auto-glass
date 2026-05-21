import { siteConfig } from "@/config/site";
import {
  buildCityFaqs,
  type LocationPageProps,
} from "@/components/LocationPage";

const PHONE = siteConfig.phone.display;

const customFaq = {
  question: "Do you service Legacy West and West Plano?",
  answer:
    "Yes. Legacy West (75024), West Plano (75093, 75025), Willow Bend (75093), East Plano (75074), and Downtown Plano (75074) are all served. Mobile setup works at Toyota HQ corporate parking, Legacy West office campuses, Shops at Willow Bend, and residential subdivisions throughout the city. Most Plano addresses fall within standard mobile coverage.",
};

export const planoCity: LocationPageProps = {
  slug: "plano",
  name: "Plano",
  heroSubtitle: `Cracked or shattered windshield in Plano? Call ${PHONE} and we will connect you with a vetted local Plano auto glass operator. Mobile service across Legacy West, Willow Bend, and the major Plano subdivisions — most jobs handled the same day, cash or insurance.`,
  neighborhoods: [
    "Legacy West",
    "West Plano",
    "East Plano",
    "Willow Bend",
    "Shops at Legacy",
    "Downtown Plano",
  ],
  highways: [
    "Dallas North Tollway",
    "Sam Rayburn Tollway (SH-121)",
    "US-75 (Central Expressway)",
    "President George Bush Turnpike",
  ],
  zipCodes: ["75023", "75024", "75025", "75074", "75075", "75093", "75094"],
  intro: [
    "Plano sits where the Dallas North Tollway meets the Sam Rayburn Tollway (SH-121), with US-75 (Central Expressway) running the east side and the President George Bush Turnpike cutting across the south. Heavy corporate traffic moves through Legacy West and the Toyota HQ campus daily, and the construction zones that stretch north along the Tollway toward Frisco produce regular flying-debris damage on the highway corridors.",
    `Hail season runs from March through June across Collin County, and Plano sits squarely inside the North Texas hail belt — a single storm can produce hundreds of damaged windshields in West Plano and Willow Bend in one afternoon. Summer heat from June through September pushes pavement temperatures past 150°F, which is enough to turn a small chip into a full-length crack in hours. Both mobile chip repair and full windshield replacement see steady demand across Plano, with insurance-assisted and cash-pay options both common. Call ${PHONE} to confirm coverage for your address.`,
  ],
  servicesIntro: `From a rock chip picked up on the Dallas North Tollway near Legacy West to a windshield shattered after a Collin County hailstorm, the Plano operators we connect drivers with handle the full range of auto glass work. Call ${PHONE} for a phone consultation, or text a photo of the damage and the vehicle year, make, and model.`,
  customFaq,
  metaDescription: `Mobile auto glass service in Plano, TX — Legacy West, Willow Bend, West Plano, Russwood Acres. Windshield replacement and repair at your home or office. Call or text ${PHONE}.`,
};

export const planoFaqs = buildCityFaqs("Plano", customFaq);
