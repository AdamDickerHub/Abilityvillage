/**
 * Special Needs Directory — Geographic Region Data
 * Africa (54 countries) and South America (12 countries) with states/provinces
 * Used by Directory filters, CountrySelector, and GeoContext
 */

export interface CountryData {
  code: string;       // ISO 3166-1 alpha-2
  name: string;
  flag: string;
  states: string[];   // States, provinces, regions, or departments
}

export interface RegionData {
  key: string;
  label: string;
  flag: string;
  short: string;
  description: string;
  countries: CountryData[];
}

// ─── AFRICA ──────────────────────────────────────────────────────────────────

export const AFRICA_COUNTRIES: CountryData[] = [
  {
    code: "DZ", name: "Algeria", flag: "🇩🇿",
    states: [
      "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra",
      "Béchar","Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret",
      "Tizi Ouzou","Algiers","Djelfa","Jijel","Sétif","Saïda","Skikda",
      "Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem",
      "M'Sila","Mascara","Ouargla","Oran","El Bayadh","Illizi","Bordj Bou Arréridj",
      "Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued","Khenchela",
      "Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent",
      "Ghardaïa","Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal",
      "Béni Abbès","In Salah","In Guezzam","Touggourt","Djanet","El M'Ghair","El Meniaa"
    ]
  },
  {
    code: "AO", name: "Angola", flag: "🇦🇴",
    states: [
      "Bengo","Benguela","Bié","Cabinda","Cuando Cubango","Cuanza Norte",
      "Cuanza Sul","Cunene","Huambo","Huíla","Luanda","Lunda Norte","Lunda Sul",
      "Malanje","Moxico","Namibe","Uíge","Zaire"
    ]
  },
  {
    code: "BJ", name: "Benin", flag: "🇧🇯",
    states: [
      "Alibori","Atakora","Atlantique","Borgou","Collines","Donga","Kouffo",
      "Littoral","Mono","Ouémé","Plateau","Zou"
    ]
  },
  {
    code: "BW", name: "Botswana", flag: "🇧🇼",
    states: [
      "Central","Chobe","Francistown","Gaborone","Ghanzi","Jwaneng","Kgalagadi",
      "Kgatleng","Kweneng","Lobatse","North East","North West","Selibe Phikwe",
      "South East","Southern","Sowa Town"
    ]
  },
  {
    code: "BF", name: "Burkina Faso", flag: "🇧🇫",
    states: [
      "Boucle du Mouhoun","Cascades","Centre","Centre-Est","Centre-Nord",
      "Centre-Ouest","Centre-Sud","Est","Hauts-Bassins","Nord","Plateau-Central",
      "Sahel","Sud-Ouest"
    ]
  },
  {
    code: "BI", name: "Burundi", flag: "🇧🇮",
    states: [
      "Bubanza","Bujumbura Mairie","Bujumbura Rural","Bururi","Cankuzo","Cibitoke",
      "Gitega","Karuzi","Kayanza","Kirundo","Makamba","Muramvya","Muyinga","Mwaro",
      "Ngozi","Rumonge","Rutana","Ruyigi"
    ]
  },
  {
    code: "CV", name: "Cape Verde", flag: "🇨🇻",
    states: [
      "Boa Vista","Brava","Maio","Mosteiros","Paul","Porto Novo","Praia",
      "Ribeira Brava","Ribeira Grande","Ribeira Grande de Santiago","Sal",
      "Santa Catarina","Santa Catarina do Fogo","Santa Cruz","São Domingos",
      "São Filipe","São Lourenço dos Órgãos","São Miguel","São Salvador do Mundo",
      "São Vicente","Tarrafal","Tarrafal de São Nicolau"
    ]
  },
  {
    code: "CM", name: "Cameroon", flag: "🇨🇲",
    states: [
      "Adamawa","Centre","East","Far North","Littoral","North","North West",
      "South","South West","West"
    ]
  },
  {
    code: "CF", name: "Central African Republic", flag: "🇨🇫",
    states: [
      "Bamingui-Bangoran","Bangui","Basse-Kotto","Haute-Kotto","Haut-Mbomou",
      "Kémo","Lobaye","Mambéré-Kadéï","Mbomou","Nana-Grébizi","Nana-Mambéré",
      "Ombella-M'Poko","Ouaka","Ouham","Ouham-Pendé","Sangha-Mbaéré","Vakaga"
    ]
  },
  {
    code: "TD", name: "Chad", flag: "🇹🇩",
    states: [
      "Bahr el Gazel","Batha","Borkou","Chari-Baguirmi","Ennedi Est","Ennedi Ouest",
      "Guéra","Hadjer-Lamis","Kanem","Lac","Logone Occidental","Logone Oriental",
      "Mandoul","Mayo-Kebbi Est","Mayo-Kebbi Ouest","Moyen-Chari","N'Djamena",
      "Ouaddaï","Salamat","Sila","Tandjilé","Tibesti","Wadi Fira"
    ]
  },
  {
    code: "KM", name: "Comoros", flag: "🇰🇲",
    states: ["Anjouan","Grande Comore","Mohéli"]
  },
  {
    code: "CG", name: "Republic of the Congo", flag: "🇨🇬",
    states: [
      "Bouenza","Brazzaville","Cuvette","Cuvette-Ouest","Kouilou","Lékoumou",
      "Likouala","Niari","Plateaux","Pointe-Noire","Pool","Sangha"
    ]
  },
  {
    code: "CD", name: "DR Congo", flag: "🇨🇩",
    states: [
      "Bas-Uélé","Équateur","Haut-Katanga","Haut-Lomami","Haut-Uélé","Ituri",
      "Kasaï","Kasaï Central","Kasaï Oriental","Kinshasa","Kongo Central","Kwango",
      "Kwilu","Lomami","Lualaba","Mai-Ndombe","Maniema","Mongala","Nord-Kivu",
      "Nord-Ubangi","Sankuru","Sud-Kivu","Sud-Ubangi","Tanganyika","Tshopo","Tshuapa"
    ]
  },
  {
    code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮",
    states: [
      "Abidjan","Bas-Sassandra","Comoé","Denguélé","Gôh-Djiboua","Lacs",
      "Lagunes","Montagnes","Sassandra-Marahoué","Savanes","Vallée du Bandama",
      "Woroba","Yamoussoukro","Zanzan"
    ]
  },
  {
    code: "DJ", name: "Djibouti", flag: "🇩🇯",
    states: ["Ali Sabieh","Arta","Dikhil","Djibouti","Obock","Tadjourah"]
  },
  {
    code: "EG", name: "Egypt", flag: "🇪🇬",
    states: [
      "Alexandria","Aswan","Asyut","Beheira","Beni Suef","Cairo","Dakahlia",
      "Damietta","Faiyum","Gharbia","Giza","Ismailia","Kafr el-Sheikh","Luxor",
      "Matruh","Minya","Monufia","New Valley","North Sinai","Port Said","Qalyubia",
      "Qena","Red Sea","Sharqia","Sohag","South Sinai","Suez"
    ]
  },
  {
    code: "GQ", name: "Equatorial Guinea", flag: "🇬🇶",
    states: [
      "Annobón","Bioko Norte","Bioko Sur","Centro Sur","Djibloho","Kié-Ntem",
      "Litoral","Wele-Nzas"
    ]
  },
  {
    code: "ER", name: "Eritrea", flag: "🇪🇷",
    states: [
      "Anseba","Debub","Gash-Barka","Maekel","Northern Red Sea","Southern Red Sea"
    ]
  },
  {
    code: "SZ", name: "Eswatini", flag: "🇸🇿",
    states: ["Hhohho","Lubombo","Manzini","Shiselweni"]
  },
  {
    code: "ET", name: "Ethiopia", flag: "🇪🇹",
    states: [
      "Addis Ababa","Afar","Amhara","Benishangul-Gumuz","Central Ethiopia",
      "Dire Dawa","Gambela","Harari","Oromia","Sidama","Somali",
      "South Ethiopia","South West Ethiopia","Tigray"
    ]
  },
  {
    code: "GA", name: "Gabon", flag: "🇬🇦",
    states: [
      "Estuaire","Haut-Ogooué","Moyen-Ogooué","Ngounié","Nyanga","Ogooué-Ivindo",
      "Ogooué-Lolo","Ogooué-Maritime","Woleu-Ntem"
    ]
  },
  {
    code: "GM", name: "Gambia", flag: "🇬🇲",
    states: [
      "Banjul","Central River","Lower River","North Bank","Upper River","West Coast"
    ]
  },
  {
    code: "GH", name: "Ghana", flag: "🇬🇭",
    states: [
      "Ahafo","Ashanti","Bono","Bono East","Central","Eastern","Greater Accra",
      "North East","Northern","Oti","Savannah","Upper East","Upper West",
      "Volta","Western","Western North"
    ]
  },
  {
    code: "GN", name: "Guinea", flag: "🇬🇳",
    states: [
      "Boké","Conakry","Faranah","Kankan","Kindia","Labé","Mamou","N'Zérékoré"
    ]
  },
  {
    code: "GW", name: "Guinea-Bissau", flag: "🇬🇼",
    states: [
      "Bafatá","Biombo","Bissau","Bolama","Cacheu","Gabú","Oio","Quinara","Tombali"
    ]
  },
  {
    code: "KE", name: "Kenya", flag: "🇰🇪",
    states: [
      "Baringo","Bomet","Bungoma","Busia","Elgeyo-Marakwet","Embu","Garissa",
      "Homa Bay","Isiolo","Kajiado","Kakamega","Kericho","Kiambu","Kilifi",
      "Kirinyaga","Kisii","Kisumu","Kitui","Kwale","Laikipia","Lamu","Machakos",
      "Makueni","Mandera","Marsabit","Meru","Migori","Mombasa","Murang'a",
      "Nairobi","Nakuru","Nandi","Narok","Nyamira","Nyandarua","Nyeri","Samburu",
      "Siaya","Taita-Taveta","Tana River","Tharaka-Nithi","Trans Nzoia","Turkana",
      "Uasin Gishu","Vihiga","Wajir","West Pokot"
    ]
  },
  {
    code: "LS", name: "Lesotho", flag: "🇱🇸",
    states: [
      "Berea","Butha-Buthe","Leribe","Mafeteng","Maseru","Mohale's Hoek",
      "Mokhotlong","Qacha's Nek","Quthing","Thaba-Tseka"
    ]
  },
  {
    code: "LR", name: "Liberia", flag: "🇱🇷",
    states: [
      "Bomi","Bong","Gbarpolu","Grand Bassa","Grand Cape Mount","Grand Gedeh",
      "Grand Kru","Lofa","Margibi","Maryland","Montserrado","Nimba","River Cess",
      "River Gee","Sinoe"
    ]
  },
  {
    code: "LY", name: "Libya", flag: "🇱🇾",
    states: [
      "Al Butnan","Al Jabal al Akhdar","Al Jabal al Gharbi","Al Jafarah",
      "Al Jufrah","Al Kufrah","Al Marj","Al Marqab","Al Wahat","An Nuqat al Khams",
      "Az Zawiyah","Benghazi","Derna","Ghat","Misrata","Murzuq","Nalut",
      "Sabha","Surt","Tripoli","Wadi al Hayaa","Wadi al Shatii","Yafran"
    ]
  },
  {
    code: "MG", name: "Madagascar", flag: "🇲🇬",
    states: [
      "Analamanga","Analanjirofo","Anosy","Atsimo-Andrefana","Atsimo-Atsinanana",
      "Atsinanana","Betsiboka","Boeny","Bongolava","Diana","Haute Matsiatra",
      "Ihorombe","Itasy","Melaky","Menabe","Sava","Sofia","Vakinankaratra","Vatovavy"
    ]
  },
  {
    code: "MW", name: "Malawi", flag: "🇲🇼",
    states: [
      "Balaka","Blantyre","Chikwawa","Chiradzulu","Chitipa","Dedza","Dowa",
      "Karonga","Kasungu","Likoma","Lilongwe","Machinga","Mangochi","Mchinji",
      "Mulanje","Mwanza","Mzimba","Neno","Nkhata Bay","Nkhotakota","Nsanje",
      "Ntcheu","Ntchisi","Phalombe","Rumphi","Salima","Thyolo","Zomba"
    ]
  },
  {
    code: "ML", name: "Mali", flag: "🇲🇱",
    states: [
      "Bamako","Gao","Kayes","Kidal","Koulikoro","Mopti","Ségou","Sikasso",
      "Taoudénit","Tombouctou"
    ]
  },
  {
    code: "MR", name: "Mauritania", flag: "🇲🇷",
    states: [
      "Adrar","Assaba","Brakna","Dakhlet Nouâdhibou","Gorgol","Guidimaka",
      "Hodh Ech Chargui","Hodh El Gharbi","Inchiri","Nouakchott Nord",
      "Nouakchott Ouest","Nouakchott Sud","Tagant","Tiris Zemmour","Trarza"
    ]
  },
  {
    code: "MU", name: "Mauritius", flag: "🇲🇺",
    states: [
      "Black River","Flacq","Grand Port","Moka","Pamplemousses","Plaines Wilhems",
      "Port Louis","Rivière du Rempart","Rodrigues","Savanne"
    ]
  },
  {
    code: "MA", name: "Morocco", flag: "🇲🇦",
    states: [
      "Béni Mellal-Khénifra","Casablanca-Settat","Darâa-Tafilalet","Drâa-Tafilalet",
      "Fès-Meknès","Guelmim-Oued Noun","Laâyoune-Sakia El Hamra","Marrakech-Safi",
      "Oriental","Rabat-Salé-Kénitra","Souss-Massa","Tanger-Tétouan-Al Hoceïma"
    ]
  },
  {
    code: "MZ", name: "Mozambique", flag: "🇲🇿",
    states: [
      "Cabo Delgado","Gaza","Inhambane","Manica","Maputo","Maputo City",
      "Nampula","Niassa","Sofala","Tete","Zambézia"
    ]
  },
  {
    code: "NA", name: "Namibia", flag: "🇳🇦",
    states: [
      "Erongo","Hardap","//Karas","Kavango East","Kavango West","Khomas",
      "Kunene","Ohangwena","Omaheke","Omusati","Oshana","Oshikoto","Otjozondjupa",
      "Zambezi"
    ]
  },
  {
    code: "NE", name: "Niger", flag: "🇳🇪",
    states: [
      "Agadez","Diffa","Dosso","Maradi","Niamey","Tahoua","Tillabéri","Zinder"
    ]
  },
  {
    code: "NG", name: "Nigeria", flag: "🇳🇬",
    states: [
      "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
      "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT (Abuja)","Gombe",
      "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
      "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
      "Taraba","Yobe","Zamfara"
    ]
  },
  {
    code: "RW", name: "Rwanda", flag: "🇷🇼",
    states: ["Eastern","Kigali","Northern","Southern","Western"]
  },
  {
    code: "ST", name: "São Tomé and Príncipe", flag: "🇸🇹",
    states: ["Príncipe","São Tomé"]
  },
  {
    code: "SN", name: "Senegal", flag: "🇸🇳",
    states: [
      "Dakar","Diourbel","Fatick","Kaffrine","Kaolack","Kédougou","Kolda",
      "Louga","Matam","Saint-Louis","Sédhiou","Tambacounda","Thiès","Ziguinchor"
    ]
  },
  {
    code: "SC", name: "Seychelles", flag: "🇸🇨",
    states: [
      "Anse aux Pins","Anse Boileau","Anse Etoile","Anse Royale","Au Cap",
      "Baie Lazare","Baie Sainte Anne","Beau Vallon","Bel Air","Bel Ombre",
      "Cascade","Glacis","Grand Anse Mahe","Grand Anse Praslin","Inner Islands",
      "La Digue","La Riviere Anglaise","Les Mamelles","Mont Buxton","Mont Fleuri",
      "Plaisance","Pointe La Rue","Port Glaud","Roche Caiman","Saint Louis","Takamaka"
    ]
  },
  {
    code: "SL", name: "Sierra Leone", flag: "🇸🇱",
    states: [
      "Eastern","North West","Northern","Southern","Western Area"
    ]
  },
  {
    code: "SO", name: "Somalia", flag: "🇸🇴",
    states: [
      "Awdal","Bakool","Banaadir","Bari","Bay","Galguduud","Gedo","Hiiraan",
      "Jubbada Dhexe","Jubbada Hoose","Mudug","Nugaal","Sanaag","Shabeellaha Dhexe",
      "Shabeellaha Hoose","Sool","Togdheer","Woqooyi Galbeed"
    ]
  },
  {
    code: "ZA", name: "South Africa", flag: "🇿🇦",
    states: [
      "Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo","Mpumalanga",
      "Northern Cape","North West","Western Cape"
    ]
  },
  {
    code: "SS", name: "South Sudan", flag: "🇸🇸",
    states: [
      "Central Equatoria","Eastern Equatoria","Jonglei","Lakes","Northern Bahr el Ghazal",
      "Unity","Upper Nile","Warrap","Western Bahr el Ghazal","Western Equatoria"
    ]
  },
  {
    code: "SD", name: "Sudan", flag: "🇸🇩",
    states: [
      "Al Jazirah","Al Qadarif","Blue Nile","Central Darfur","East Darfur",
      "Kassala","Khartoum","North Darfur","North Kordofan","Northern","Red Sea",
      "River Nile","Sennar","South Darfur","South Kordofan","West Darfur",
      "West Kordofan","White Nile"
    ]
  },
  {
    code: "TZ", name: "Tanzania", flag: "🇹🇿",
    states: [
      "Arusha","Dar es Salaam","Dodoma","Geita","Iringa","Kagera","Katavi",
      "Kigoma","Kilimanjaro","Lindi","Manyara","Mara","Mbeya","Mjini Magharibi",
      "Morogoro","Mtwara","Mwanza","Njombe","Pemba North","Pemba South","Pwani",
      "Rukwa","Ruvuma","Shinyanga","Simiyu","Singida","Songwe","Tabora","Tanga",
      "Unguja North","Unguja South"
    ]
  },
  {
    code: "TG", name: "Togo", flag: "🇹🇬",
    states: ["Centrale","Kara","Maritime","Plateaux","Savanes"]
  },
  {
    code: "TN", name: "Tunisia", flag: "🇹🇳",
    states: [
      "Ariana","Béja","Ben Arous","Bizerte","Gabès","Gafsa","Jendouba","Kairouan",
      "Kasserine","Kébili","Kef","Mahdia","Manouba","Médenine","Monastir","Nabeul",
      "Sfax","Sidi Bouzid","Siliana","Sousse","Tataouine","Tozeur","Tunis","Zaghouan"
    ]
  },
  {
    code: "UG", name: "Uganda", flag: "🇺🇬",
    states: [
      "Abim","Adjumani","Agago","Alebtong","Amolatar","Amudat","Amuria","Amuru",
      "Apac","Arua","Budaka","Bududa","Bugiri","Bugweri","Buhweju","Buikwe",
      "Bukedea","Bukomansimbi","Bukwo","Bulambuli","Buliisa","Bundibugyo",
      "Bunyangabu","Bushenyi","Busia","Butaleja","Butebo","Buvuma","Buyende",
      "Dokolo","Gomba","Gulu","Hoima","Ibanda","Iganga","Isingiro","Jinja",
      "Kaabong","Kabale","Kabarole","Kaberamaido","Kagadi","Kakumiro","Kalaki",
      "Kalangala","Kaliro","Kalungu","Kampala","Kamuli","Kamwenge","Kanungu",
      "Kapchorwa","Kapelebyong","Karenga","Kasanda","Kasese","Katakwi","Kayunga",
      "Kazo","Kibaale","Kiboga","Kibuku","Kikuube","Kiruhura","Kiryandongo",
      "Kisoro","Kitagwenda","Kitgum","Koboko","Kole","Kotido","Kumi","Kwania",
      "Kween","Kyankwanzi","Kyegegwa","Kyenjojo","Kyotera","Lamwo","Lira",
      "Luuka","Luwero","Lwengo","Lyantonde","Madi-Okollo","Manafwa","Maracha",
      "Masaka","Masindi","Mayuge","Mbale","Mbarara","Mitooma","Mityana","Moroto",
      "Moyo","Mpigi","Mubende","Mukono","Nabilatuk","Nakapiripirit","Nakaseke",
      "Nakasongola","Namayingo","Namisindwa","Namutumba","Napak","Nebbi","Ngora",
      "Ntoroko","Ntungamo","Nwoya","Obongi","Omoro","Otuke","Oyam","Pader",
      "Pakwach","Pallisa","Rakai","Rubanda","Rubirizi","Rukiga","Rukungiri",
      "Rwampara","Sembabule","Serere","Sheema","Sironko","Soroti","Tororo",
      "Wakiso","Yumbe","Zombo"
    ]
  },
  {
    code: "ZM", name: "Zambia", flag: "🇿🇲",
    states: [
      "Central","Copperbelt","Eastern","Luapula","Lusaka","Muchinga",
      "Northern","North-Western","Southern","Western"
    ]
  },
  {
    code: "ZW", name: "Zimbabwe", flag: "🇿🇼",
    states: [
      "Bulawayo","Harare","Manicaland","Mashonaland Central","Mashonaland East",
      "Mashonaland West","Masvingo","Matabeleland North","Matabeleland South","Midlands"
    ]
  },
];

// ─── SOUTH AMERICA ────────────────────────────────────────────────────────────

export const SOUTH_AMERICA_COUNTRIES: CountryData[] = [
  {
    code: "AR", name: "Argentina", flag: "🇦🇷",
    states: [
      "Buenos Aires","Buenos Aires (City)","Catamarca","Chaco","Chubut","Córdoba",
      "Corrientes","Entre Ríos","Formosa","Jujuy","La Pampa","La Rioja","Mendoza",
      "Misiones","Neuquén","Río Negro","Salta","San Juan","San Luis","Santa Cruz",
      "Santa Fe","Santiago del Estero","Tierra del Fuego","Tucumán"
    ]
  },
  {
    code: "BO", name: "Bolivia", flag: "🇧🇴",
    states: [
      "Beni","Chuquisaca","Cochabamba","La Paz","Oruro","Pando","Potosí",
      "Santa Cruz","Tarija"
    ]
  },
  {
    code: "BR", name: "Brazil", flag: "🇧🇷",
    states: [
      "Acre","Alagoas","Amapá","Amazonas","Bahia","Ceará","Distrito Federal",
      "Espírito Santo","Goiás","Maranhão","Mato Grosso","Mato Grosso do Sul",
      "Minas Gerais","Pará","Paraíba","Paraná","Pernambuco","Piauí","Rio de Janeiro",
      "Rio Grande do Norte","Rio Grande do Sul","Rondônia","Roraima","Santa Catarina",
      "São Paulo","Sergipe","Tocantins"
    ]
  },
  {
    code: "CL", name: "Chile", flag: "🇨🇱",
    states: [
      "Aisén del General Carlos Ibáñez del Campo","Antofagasta","Arica y Parinacota",
      "Atacama","Biobío","Coquimbo","La Araucanía","Libertador General Bernardo O'Higgins",
      "Los Lagos","Los Ríos","Magallanes y de la Antártica Chilena","Maule",
      "Metropolitana de Santiago","Ñuble","Tarapacá","Valparaíso"
    ]
  },
  {
    code: "CO", name: "Colombia", flag: "🇨🇴",
    states: [
      "Amazonas","Antioquia","Arauca","Archipiélago de San Andrés","Atlántico",
      "Bogotá D.C.","Bolívar","Boyacá","Caldas","Caquetá","Casanare","Cauca",
      "Cesar","Chocó","Córdoba","Cundinamarca","Guainía","Guaviare","Huila",
      "La Guajira","Magdalena","Meta","Nariño","Norte de Santander","Putumayo",
      "Quindío","Risaralda","Santander","Sucre","Tolima","Valle del Cauca",
      "Vaupés","Vichada"
    ]
  },
  {
    code: "EC", name: "Ecuador", flag: "🇪🇨",
    states: [
      "Azuay","Bolívar","Cañar","Carchi","Chimborazo","Cotopaxi","El Oro",
      "Esmeraldas","Galápagos","Guayas","Imbabura","Loja","Los Ríos","Manabí",
      "Morona Santiago","Napo","Orellana","Pastaza","Pichincha","Santa Elena",
      "Santo Domingo de los Tsáchilas","Sucumbíos","Tungurahua","Zamora Chinchipe"
    ]
  },
  {
    code: "GY", name: "Guyana", flag: "🇬🇾",
    states: [
      "Barima-Waini","Cuyuni-Mazaruni","Demerara-Mahaica","East Berbice-Corentyne",
      "Essequibo Islands-West Demerara","Mahaica-Berbice","Pomeroon-Supenaam",
      "Potaro-Siparuni","Upper Demerara-Berbice","Upper Takutu-Upper Essequibo"
    ]
  },
  {
    code: "PY", name: "Paraguay", flag: "🇵🇾",
    states: [
      "Alto Paraguay","Alto Paraná","Amambay","Asunción","Boquerón","Caaguazú",
      "Caazapá","Canindeyú","Central","Concepción","Cordillera","Guairá",
      "Itapúa","Misiones","Ñeembucú","Paraguarí","Presidente Hayes","San Pedro"
    ]
  },
  {
    code: "PE", name: "Peru", flag: "🇵🇪",
    states: [
      "Amazonas","Áncash","Apurímac","Arequipa","Ayacucho","Cajamarca","Callao",
      "Cusco","Huancavelica","Huánuco","Ica","Junín","La Libertad","Lambayeque",
      "Lima","Loreto","Madre de Dios","Moquegua","Pasco","Piura","Puno",
      "San Martín","Tacna","Tumbes","Ucayali"
    ]
  },
  {
    code: "SR", name: "Suriname", flag: "🇸🇷",
    states: [
      "Brokopondo","Commewijne","Coronie","Marowijne","Nickerie","Para",
      "Paramaribo","Saramacca","Sipaliwini","Wanica"
    ]
  },
  {
    code: "UY", name: "Uruguay", flag: "🇺🇾",
    states: [
      "Artigas","Canelones","Cerro Largo","Colonia","Durazno","Flores","Florida",
      "Lavalleja","Maldonado","Montevideo","Paysandú","Río Negro","Rivera",
      "Rocha","Salto","San José","Soriano","Tacuarembó","Treinta y Tres"
    ]
  },
  {
    code: "VE", name: "Venezuela", flag: "🇻🇪",
    states: [
      "Amazonas","Anzoátegui","Apure","Aragua","Barinas","Bolívar","Carabobo",
      "Cojedes","Delta Amacuro","Distrito Capital","Falcón","Guárico","Lara",
      "Mérida","Miranda","Monagas","Nueva Esparta","Portuguesa","Sucre","Táchira",
      "Trujillo","Vargas","Yaracuy","Zulia"
    ]
  },
];

// ─── REGION METADATA ─────────────────────────────────────────────────────────

export const AFRICA_REGION: RegionData = {
  key: "africa",
  label: "Africa",
  flag: "🌍",
  short: "Africa",
  description: "54 countries across the African continent",
  countries: AFRICA_COUNTRIES,
};

export const SOUTH_AMERICA_REGION: RegionData = {
  key: "south-america",
  label: "South America",
  flag: "🌎",
  short: "S. America",
  description: "12 countries across South America",
  countries: SOUTH_AMERICA_COUNTRIES,
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

/** Get all country names for a region */
export function getCountryNames(region: RegionData): string[] {
  return region.countries.map(c => c.name);
}

/** Get all states/provinces for a country within a region */
export function getStatesForCountry(region: RegionData, countryCode: string): string[] {
  return region.countries.find(c => c.code === countryCode)?.states ?? [];
}

/** Map ISO country code to our region key */
export function mapISOToRegion(countryCode: string): "africa" | "south-america" | null {
  const cc = countryCode.toUpperCase();
  if (AFRICA_COUNTRIES.some(c => c.code === cc)) return "africa";
  if (SOUTH_AMERICA_COUNTRIES.some(c => c.code === cc)) return "south-america";
  return null;
}

/** All African ISO codes for geo-detection */
export const AFRICA_ISO_CODES = new Set(AFRICA_COUNTRIES.map(c => c.code));

/** All South American ISO codes for geo-detection */
export const SOUTH_AMERICA_ISO_CODES = new Set(SOUTH_AMERICA_COUNTRIES.map(c => c.code));
