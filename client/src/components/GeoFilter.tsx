/* GeoFilter — Cascading Continent → Country → State/Province filter
 * Used in the Directory to let users drill down geographically
 */
import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AFRICA_COUNTRIES,
  SOUTH_AMERICA_COUNTRIES,
  MIDDLE_EAST_COUNTRIES,
  ASIA_PACIFIC_COUNTRIES,
  type CountryData,
} from "@/data/regions";
import type { Region } from "@/contexts/GeoContext";

// USA states
const USA_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming","District of Columbia",
];

// Canadian provinces
const CANADA_PROVINCES = [
  "Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador",
  "Northwest Territories","Nova Scotia","Nunavut","Ontario","Prince Edward Island",
  "Quebec","Saskatchewan","Yukon",
];

// UK regions
const UK_REGIONS = [
  "England","Scotland","Wales","Northern Ireland",
  "London","South East","South West","East of England","East Midlands",
  "West Midlands","Yorkshire and the Humber","North West","North East",
];

// European countries
const EUROPE_COUNTRIES: CountryData[] = [
  { code: "AT", name: "Austria", flag: "🇦🇹", states: ["Vienna","Lower Austria","Upper Austria","Styria","Tyrol","Carinthia","Salzburg","Vorarlberg","Burgenland"] },
  { code: "BE", name: "Belgium", flag: "🇧🇪", states: ["Brussels","Flanders","Wallonia"] },
  { code: "FR", name: "France", flag: "🇫🇷", states: ["Île-de-France","Auvergne-Rhône-Alpes","Nouvelle-Aquitaine","Occitanie","Hauts-de-France","Grand Est","Pays de la Loire","Normandie","Bretagne","Bourgogne-Franche-Comté","Centre-Val de Loire","Provence-Alpes-Côte d'Azur","Corse"] },
  { code: "DE", name: "Germany", flag: "🇩🇪", states: ["Bavaria","North Rhine-Westphalia","Baden-Württemberg","Lower Saxony","Hesse","Saxony","Rhineland-Palatinate","Berlin","Schleswig-Holstein","Brandenburg","Saxony-Anhalt","Thuringia","Hamburg","Mecklenburg-Vorpommern","Saarland","Bremen"] },
  { code: "IT", name: "Italy", flag: "🇮🇹", states: ["Lombardy","Lazio","Campania","Sicily","Veneto","Emilia-Romagna","Piedmont","Apulia","Tuscany","Calabria","Sardinia","Liguria","Marche","Abruzzo","Friuli-Venezia Giulia","Trentino-Alto Adige","Umbria","Basilicata","Molise","Valle d'Aosta"] },
  { code: "ES", name: "Spain", flag: "🇪🇸", states: ["Andalusia","Catalonia","Community of Madrid","Valencian Community","Galicia","Castile and León","Basque Country","Castilla-La Mancha","Canary Islands","Murcia","Aragon","Extremadura","Balearic Islands","Asturias","Navarre","Cantabria","La Rioja","Ceuta","Melilla"] },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", states: ["North Holland","South Holland","Utrecht","North Brabant","Gelderland","Overijssel","Groningen","Friesland","Drenthe","Zeeland","Limburg","Flevoland"] },
  { code: "PL", name: "Poland", flag: "🇵🇱", states: ["Masovian","Silesian","Greater Poland","Lesser Poland","Łódź","Lower Silesian","Kuyavian-Pomeranian","Lublin","Pomeranian","West Pomeranian","Warmian-Masurian","Lubusz","Subcarpathian","Świętokrzyskie","Opole","Podlaskie"] },
  { code: "PT", name: "Portugal", flag: "🇵🇹", states: ["Lisbon","Porto","Braga","Setúbal","Aveiro","Coimbra","Leiria","Faro","Santarém","Viseu","Viana do Castelo","Vila Real","Bragança","Guarda","Castelo Branco","Évora","Beja","Portalegre","Açores","Madeira"] },
  { code: "SE", name: "Sweden", flag: "🇸🇪", states: ["Stockholm","Västra Götaland","Skåne","Östergötland","Jönköping","Uppsala","Örebro","Dalarna","Gävleborg","Norrbotten","Västernorrland","Halland","Södermanland","Värmland","Västmanland","Blekinge","Kronoberg","Kalmar","Jämtland","Gotland","Västerbotten"] },
  { code: "NO", name: "Norway", flag: "🇳🇴", states: ["Oslo","Viken","Innlandet","Vestfold og Telemark","Agder","Rogaland","Vestland","Møre og Romsdal","Trøndelag","Nordland","Troms og Finnmark"] },
  { code: "DK", name: "Denmark", flag: "🇩🇰", states: ["Capital Region","Region Zealand","Region of Southern Denmark","Central Denmark Region","North Denmark Region"] },
  { code: "FI", name: "Finland", flag: "🇫🇮", states: ["Uusimaa","Southwest Finland","Satakunta","Kanta-Häme","Pirkanmaa","Päijät-Häme","Kymenlaakso","South Karelia","South Savo","North Savo","North Karelia","Central Finland","South Ostrobothnia","Ostrobothnia","Central Ostrobothnia","North Ostrobothnia","Kainuu","Lapland","Åland"] },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", states: ["Zurich","Bern","Vaud","Aargau","St. Gallen","Geneva","Lucerne","Ticino","Valais","Basel-Landschaft","Fribourg","Solothurn","Graubünden","Thurgau","Basel-Stadt","Neuchâtel","Schwyz","Zug","Jura","Obwalden","Nidwalden","Glarus","Schaffhausen","Appenzell Ausserrhoden","Appenzell Innerrhoden","Uri"] },
  { code: "GR", name: "Greece", flag: "🇬🇷", states: ["Attica","Central Macedonia","Thessaly","Western Greece","Peloponnese","Eastern Macedonia and Thrace","Crete","Epirus","Western Macedonia","Ionian Islands","North Aegean","South Aegean","Central Greece","Mount Athos"] },
  { code: "CZ", name: "Czech Republic", flag: "🇨🇿", states: ["Prague","Central Bohemia","South Bohemia","Plzeň","Karlovy Vary","Ústí nad Labem","Liberec","Hradec Králové","Pardubice","Vysočina","South Moravia","Olomouc","Moravian-Silesian","Zlín"] },
  { code: "HU", name: "Hungary", flag: "🇭🇺", states: ["Budapest","Pest","Bács-Kiskun","Baranya","Békés","Borsod-Abaúj-Zemplén","Csongrád-Csanád","Fejér","Győr-Moson-Sopron","Hajdú-Bihar","Heves","Jász-Nagykun-Szolnok","Komárom-Esztergom","Nógrád","Somogy","Szabolcs-Szatmár-Bereg","Tolna","Vas","Veszprém","Zala"] },
  { code: "RO", name: "Romania", flag: "🇷🇴", states: ["Bucharest","Cluj","Iași","Timișoara","Constanța","Brașov","Galați","Craiova","Ploiești","Brăila","Oradea","Bacău","Arad","Pitești","Sibiu","Târgu Mureș","Baia Mare","Buzău","Satu Mare","Botoșani"] },
  { code: "UA", name: "Ukraine", flag: "🇺🇦", states: ["Kyiv","Kharkiv","Odessa","Dnipro","Donetsk","Zaporizhzhia","Lviv","Kryvyi Rih","Mykolaiv","Mariupol","Luhansk","Vinnytsia","Makiivka","Kherson","Simferopol","Chernivtsi","Poltava","Khmelnytskyi","Cherkasy","Zhytomyr"] },
];

// Region → countries mapping
const REGION_COUNTRIES: Partial<Record<Region, CountryData[]>> = {
  europe: EUROPE_COUNTRIES,
  africa: AFRICA_COUNTRIES,
  "south-america": SOUTH_AMERICA_COUNTRIES,
  "middle-east": MIDDLE_EAST_COUNTRIES,
  "asia-pacific": ASIA_PACIFIC_COUNTRIES,
};

// Regions with flat state lists (not country-based)
const REGION_FLAT_STATES: Partial<Record<Region, string[]>> = {
  usa: USA_STATES,
  canada: CANADA_PROVINCES,
  uk: UK_REGIONS,
};

interface GeoFilterProps {
  region: Region | "all";
  country: string;
  state: string;
  onRegionChange: (r: Region | "all") => void;
  onCountryChange: (c: string) => void;
  onStateChange: (s: string) => void;
}

const ALL_REGIONS: { value: Region | "all"; label: string; flag: string }[] = [
  { value: "all", label: "All Regions", flag: "🌍" },
  { value: "usa", label: "United States", flag: "🇺🇸" },
  { value: "canada", label: "Canada", flag: "🇨🇦" },
  { value: "uk", label: "United Kingdom", flag: "🇬🇧" },
  { value: "europe", label: "Europe", flag: "🇪🇺" },
  { value: "africa", label: "Africa", flag: "🌍" },
  { value: "south-america", label: "South America", flag: "🌎" },
  { value: "middle-east", label: "Middle East", flag: "☪" },
  { value: "asia-pacific", label: "Asia-Pacific", flag: "🌏" },
];

export default function GeoFilter({
  region,
  country,
  state,
  onRegionChange,
  onCountryChange,
  onStateChange,
}: GeoFilterProps) {
  // Determine available countries for the selected region
  const countries = useMemo<CountryData[] | null>(() => {
    if (!region || region === "all") return null;
    return REGION_COUNTRIES[region as Region] ?? null;
  }, [region]);

  // Determine available states for the selected country (or flat region)
  const states = useMemo<string[] | null>(() => {
    if (!region || region === "all") return null;
    // Flat state regions (USA, Canada, UK)
    const flat = REGION_FLAT_STATES[region as Region];
    if (flat) return flat;
    // Country-based regions
    if (country && countries) {
      const found = countries.find(c => c.name === country);
      return found?.states ?? null;
    }
    return null;
  }, [region, country, countries]);

  const handleRegionChange = (val: string) => {
    onRegionChange(val as Region | "all");
    onCountryChange("");
    onStateChange("");
  };

  const handleCountryChange = (val: string) => {
    onCountryChange(val === "__all__" ? "" : val);
    onStateChange("");
  };

  const handleStateChange = (val: string) => {
    onStateChange(val === "__all__" ? "" : val);
  };

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {/* Region / Continent */}
      <Select value={region || "all"} onValueChange={handleRegionChange}>
        <SelectTrigger className="w-[170px] h-9 text-sm bg-white border-gray-200">
          <SelectValue placeholder="All Regions" />
        </SelectTrigger>
        <SelectContent>
          {ALL_REGIONS.map(r => (
            <SelectItem key={r.value} value={r.value}>
              <span className="mr-1.5 inline-flex align-middle">{r.value === "middle-east" ? <img src="/manus-storage/middle-east-crescent-star-marker_65502aed.webp" alt="" aria-hidden="true" className="h-4 w-4 rounded-full object-cover" /> : r.flag}</span>{r.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Country — only shown for multi-country regions */}
      {countries && countries.length > 0 && (
        <Select value={country || "__all__"} onValueChange={handleCountryChange}>
          <SelectTrigger className="w-[180px] h-9 text-sm bg-white border-gray-200">
            <SelectValue placeholder="All Countries" />
          </SelectTrigger>
          <SelectContent className="max-h-60">
            <SelectItem value="__all__">All Countries</SelectItem>
            {countries.map(c => (
              <SelectItem key={c.code} value={c.name}>
                <span className="mr-1.5">{c.flag}</span>{c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* State / Province — shown when states are available */}
      {states && states.length > 0 && (
        <Select value={state || "__all__"} onValueChange={handleStateChange}>
          <SelectTrigger className="w-[190px] h-9 text-sm bg-white border-gray-200">
            <SelectValue placeholder="All States/Provinces" />
          </SelectTrigger>
          <SelectContent className="max-h-60">
            <SelectItem value="__all__">All States/Provinces</SelectItem>
            {states.map(s => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
