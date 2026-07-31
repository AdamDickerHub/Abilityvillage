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

// ─── MIDDLE EAST ─────────────────────────────────────────────────────────────

export const MIDDLE_EAST_COUNTRIES: CountryData[] = [
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", states: ["Abu Dhabi","Dubai","Sharjah","Ajman","Umm Al Quwain","Ras Al Khaimah","Fujairah"] },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", states: ["Riyadh","Mecca","Medina","Eastern Province","Asir","Tabuk","Hail","Northern Borders","Jazan","Najran","Al Bahah","Al Jawf","Qassim"] },
  { code: "IL", name: "Israel", flag: "🇮🇱", states: ["Jerusalem","Tel Aviv","Haifa","Northern","Southern","Central","Judea and Samaria"] },
  { code: "JO", name: "Jordan", flag: "🇯🇴", states: ["Amman","Zarqa","Irbid","Aqaba","Mafraq","Karak","Balqa","Madaba","Ajloun","Jerash","Ma'an","Tafilah"] },
  { code: "LB", name: "Lebanon", flag: "🇱🇧", states: ["Beirut","Mount Lebanon","North Lebanon","South Lebanon","Bekaa","Nabatieh","Baalbek-Hermel","Akkar"] },
  { code: "KW", name: "Kuwait", flag: "🇰🇼", states: ["Al Asimah","Hawalli","Farwaniya","Mubarak Al-Kabeer","Ahmadi","Jahra"] },
  { code: "QA", name: "Qatar", flag: "🇶🇦", states: ["Doha","Al Rayyan","Al Wakrah","Al Khor","Al Shamal","Al Shahaniya","Umm Salal","Al Daayen"] },
  { code: "BH", name: "Bahrain", flag: "🇧🇭", states: ["Capital","Muharraq","Northern","Southern"] },
  { code: "OM", name: "Oman", flag: "🇴🇲", states: ["Muscat","Dhofar","Musandam","Al Buraymi","Ad Dakhiliyah","North Al Batinah","South Al Batinah","North Ash Sharqiyah","South Ash Sharqiyah","Al Wusta","Adh Dhahirah"] },
  { code: "YE", name: "Yemen", flag: "🇾🇪", states: ["Sana'a","Aden","Taiz","Al Hudaydah","Ibb","Dhamar","Hadramawt","Al Mahwit","Lahij","Abyan","Shabwah","Al Bayda","Al Jawf","Marib","Sa'dah","Hajjah","Al Mahrah","Socotra"] },
  { code: "IQ", name: "Iraq", flag: "🇮🇶", states: ["Baghdad","Basra","Nineveh","Erbil","Sulaymaniyah","Dohuk","Kirkuk","Anbar","Diyala","Saladin","Wasit","Babylon","Karbala","Najaf","Qadisiyyah","Muthanna","Dhi Qar","Maysan"] },
  { code: "SY", name: "Syria", flag: "🇸🇾", states: ["Damascus","Aleppo","Homs","Latakia","Hama","Deir ez-Zor","Daraa","Idlib","Raqqa","Hasakah","Tartus","Quneitra","Sweida","Rif Dimashq"] },
  { code: "IR", name: "Iran", flag: "🇮🇷", states: ["Tehran","Isfahan","Fars","Khorasan Razavi","Khuzestan","East Azerbaijan","West Azerbaijan","Mazandaran","Gilan","Kermanshah","Alborz","Lorestan","Markazi","Golestan","Semnan","Qom","Zanjan","Ilam","Bushehr","Hormozgan","Sistan and Baluchestan","Kohgiluyeh and Boyer-Ahmad","Chaharmahal and Bakhtiari","North Khorasan","South Khorasan","Ardabil","Qazvin","Yazd","Kerman","Hamadan","Kurdestan"] },
  { code: "PS", name: "Palestine", flag: "🇵🇸", states: ["West Bank","Gaza Strip"] },
  { code: "TR", name: "Turkey", flag: "🇹🇷", states: ["Istanbul","Ankara","Izmir","Bursa","Antalya","Adana","Konya","Gaziantep","Mersin","Kayseri","Eskisehir","Diyarbakir","Samsun","Denizli","Sanliurfa","Adapazari","Malatya","Kahramanmaras","Erzurum","Van"] },
  { code: "EG", name: "Egypt", flag: "🇪🇬", states: ["Cairo","Alexandria","Giza","Qalyubia","Sharqia","Dakahlia","Beheira","Kafr el-Sheikh","Gharbia","Monufia","Faiyum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matruh","North Sinai","South Sinai","Ismailia","Suez","Port Said","Damietta"] },
  { code: "AF", name: "Afghanistan", flag: "🇦🇫", states: ["Kabul","Kandahar","Herat","Mazar-i-Sharif","Kunduz","Jalalabad","Ghazni","Balkh","Nangarhar","Badakhshan","Bamyan","Farah","Faryab","Ghor","Helmand","Jawzjan","Khost","Kunar","Laghman","Logar","Nimroz","Nuristan","Paktia","Paktika","Panjshir","Parwan","Samangan","Sar-e Pol","Takhar","Urozgan","Wardak","Zabul"] },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", states: ["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Islamabad Capital Territory","Gilgit-Baltistan","Azad Kashmir"] },
];

// ─── ASIA-PACIFIC ─────────────────────────────────────────────────────────────

export const ASIA_PACIFIC_COUNTRIES: CountryData[] = [
  { code: "AU", name: "Australia", flag: "🇦🇺", states: ["New South Wales","Victoria","Queensland","Western Australia","South Australia","Tasmania","Australian Capital Territory","Northern Territory"] },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", states: ["Auckland","Wellington","Canterbury","Waikato","Bay of Plenty","Manawatu-Whanganui","Hawke's Bay","Otago","Northland","Taranaki","Nelson","Southland","Gisborne","Marlborough","West Coast","Tasman"] },
  { code: "IN", name: "India", flag: "🇮🇳", states: ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu and Kashmir","Ladakh"] },
  { code: "CN", name: "China", flag: "🇨🇳", states: ["Beijing","Shanghai","Guangdong","Zhejiang","Jiangsu","Shandong","Henan","Sichuan","Hubei","Hunan","Fujian","Anhui","Liaoning","Hebei","Shaanxi","Jilin","Heilongjiang","Yunnan","Guangxi","Xinjiang","Inner Mongolia","Guizhou","Shanxi","Jiangxi","Gansu","Hainan","Ningxia","Tibet","Qinghai","Chongqing","Tianjin"] },
  { code: "JP", name: "Japan", flag: "🇯🇵", states: ["Tokyo","Osaka","Kanagawa","Aichi","Saitama","Chiba","Hyogo","Hokkaido","Fukuoka","Shizuoka","Ibaraki","Hiroshima","Kyoto","Miyagi","Niigata","Nagano","Gifu","Tochigi","Okayama","Gunma","Mie","Fukushima","Kagoshima","Ehime","Okinawa","Nara","Kumamoto","Shiga","Aomori","Iwate","Yamaguchi","Nagasaki","Miyazaki","Akita","Yamagata","Ishikawa","Toyama","Wakayama","Tokushima","Kochi","Shimane","Saga","Fukui","Tottori","Yamanashi","Oita","Kagawa","Iwate"] },
  { code: "KR", name: "South Korea", flag: "🇰🇷", states: ["Seoul","Busan","Incheon","Daegu","Daejeon","Gwangju","Ulsan","Sejong","Gyeonggi","Gangwon","North Chungcheong","South Chungcheong","North Jeolla","South Jeolla","North Gyeongsang","South Gyeongsang","Jeju"] },
  { code: "SG", name: "Singapore", flag: "🇸🇬", states: ["Central Region","East Region","North Region","North-East Region","West Region"] },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", states: ["Johor","Kedah","Kelantan","Malacca","Negeri Sembilan","Pahang","Penang","Perak","Perlis","Sabah","Sarawak","Selangor","Terengganu","Kuala Lumpur","Labuan","Putrajaya"] },
  { code: "TH", name: "Thailand", flag: "🇹🇭", states: ["Bangkok","Chiang Mai","Phuket","Chonburi","Nonthaburi","Pathum Thani","Samut Prakan","Nakhon Ratchasima","Udon Thani","Khon Kaen","Chiang Rai","Songkhla","Surat Thani","Nakhon Si Thammarat","Rayong","Lampang","Phitsanulok","Nakhon Sawan","Ubon Ratchathani","Sakon Nakhon"] },
  { code: "ID", name: "Indonesia", flag: "🇮🇩", states: ["Jakarta","West Java","East Java","Central Java","North Sumatra","South Sulawesi","Banten","East Kalimantan","Riau","South Sumatra","West Kalimantan","Lampung","Bali","West Sumatra","South Kalimantan","Aceh","North Sulawesi","Yogyakarta","East Nusa Tenggara","West Nusa Tenggara","Maluku","North Maluku","West Papua","Papua"] },
  { code: "PH", name: "Philippines", flag: "🇵🇭", states: ["Metro Manila","Cebu","Davao","Laguna","Cavite","Bulacan","Pampanga","Batangas","Rizal","Quezon","Iloilo","Negros Occidental","Pangasinan","Leyte","Nueva Ecija","Zamboanga del Sur","Misamis Oriental","Albay","Camarines Sur","Bukidnon","Isabela","Cagayan","Benguet","Bohol","Palawan"] },
  { code: "VN", name: "Vietnam", flag: "🇻🇳", states: ["Hanoi","Ho Chi Minh City","Da Nang","Hai Phong","Can Tho","Binh Duong","Dong Nai","Ba Ria-Vung Tau","Long An","Tien Giang","Khanh Hoa","Lam Dong","Nghe An","Thanh Hoa","Quang Nam","Quang Ngai","Binh Dinh","Phu Yen","Ninh Thuan","Binh Thuan"] },
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", states: ["Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh"] },
  { code: "LK", name: "Sri Lanka", flag: "🇱🇰", states: ["Western","Central","Southern","Northern","Eastern","North Western","North Central","Uva","Sabaragamuwa"] },
  { code: "NP", name: "Nepal", flag: "🇳🇵", states: ["Bagmati","Gandaki","Lumbini","Koshi","Madhesh","Sudurpashchim","Karnali"] },
  { code: "MM", name: "Myanmar", flag: "🇲🇲", states: ["Yangon","Mandalay","Naypyidaw","Sagaing","Bago","Magway","Tanintharyi","Ayeyarwady","Chin","Kachin","Kayah","Karen","Mon","Rakhine","Shan"] },
  { code: "KH", name: "Cambodia", flag: "🇰🇭", states: ["Phnom Penh","Siem Reap","Sihanoukville","Battambang","Kampong Cham","Kandal","Kampong Speu","Takeo","Kampot","Pursat"] },
  { code: "PG", name: "Papua New Guinea", flag: "🇵🇬", states: ["National Capital District","Morobe","Eastern Highlands","Western Highlands","Madang","East Sepik","West Sepik","Milne Bay","Oro","Central","Gulf","Western","Southern Highlands","Enga","Simbu","Manus","New Ireland","East New Britain","West New Britain","Bougainville"] },
  { code: "FJ", name: "Fiji", flag: "🇫🇯", states: ["Central","Eastern","Northern","Western","Rotuma"] },
  { code: "TW", name: "Taiwan", flag: "🇹🇼", states: ["Taipei","New Taipei","Taoyuan","Taichung","Tainan","Kaohsiung","Keelung","Hsinchu","Chiayi","Miaoli","Changhua","Nantou","Yunlin","Pingtung","Yilan","Hualien","Taitung","Penghu","Kinmen","Lienchiang"] },
  { code: "HK", name: "Hong Kong", flag: "🇭🇰", states: ["Hong Kong Island","Kowloon","New Territories"] },
];

/** All Middle East ISO codes for geo-detection */
export const MIDDLE_EAST_ISO_CODES = new Set(MIDDLE_EAST_COUNTRIES.map(c => c.code));

/** All Asia-Pacific ISO codes for geo-detection */
export const ASIA_PACIFIC_ISO_CODES = new Set(ASIA_PACIFIC_COUNTRIES.map(c => c.code));

// ─── CENTRAL AMERICA ─────────────────────────────────────────────────────────

export const CENTRAL_AMERICA_COUNTRIES: CountryData[] = [
  {
    code: "BZ", name: "Belize", flag: "🇧🇿",
    states: ["Belize","Cayo","Corozal","Orange Walk","Stann Creek","Toledo"]
  },
  {
    code: "CR", name: "Costa Rica", flag: "🇨🇷",
    states: ["San José","Alajuela","Cartago","Heredia","Guanacaste","Puntarenas","Limón"]
  },
  {
    code: "SV", name: "El Salvador", flag: "🇸🇻",
    states: ["Ahuachapán","Cabañas","Chalatenango","Cuscatlán","La Libertad","La Paz","La Unión","Morazán","San Miguel","San Salvador","San Vicente","Santa Ana","Sonsonate","Usulután"]
  },
  {
    code: "GT", name: "Guatemala", flag: "🇬🇹",
    states: ["Alta Verapaz","Baja Verapaz","Chimaltenango","Chiquimula","El Progreso","Escuintla","Guatemala","Huehuetenango","Izabal","Jalapa","Jutiapa","Petén","Quetzaltenango","Quiché","Retalhuleu","Sacatepéquez","San Marcos","Santa Rosa","Sololá","Suchitepéquez","Totonicapán","Zacapa"]
  },
  {
    code: "HN", name: "Honduras", flag: "🇭🇳",
    states: ["Atlántida","Choluteca","Colón","Comayagua","Copán","Cortés","El Paraíso","Francisco Morazán","Gracias a Dios","Intibucá","Islas de la Bahía","La Paz","Lempira","Ocotepeque","Olancho","Santa Bárbara","Valle","Yoro"]
  },
  {
    code: "MX", name: "Mexico", flag: "🇲🇽",
    states: ["Aguascalientes","Baja California","Baja California Sur","Campeche","Chiapas","Chihuahua","Ciudad de México","Coahuila","Colima","Durango","Guanajuato","Guerrero","Hidalgo","Jalisco","México","Michoacán","Morelos","Nayarit","Nuevo León","Oaxaca","Puebla","Querétaro","Quintana Roo","San Luis Potosí","Sinaloa","Sonora","Tabasco","Tamaulipas","Tlaxcala","Veracruz","Yucatán","Zacatecas"]
  },
  {
    code: "NI", name: "Nicaragua", flag: "🇳🇮",
    states: ["Boaco","Carazo","Chinandega","Chontales","Estelí","Granada","Jinotega","León","Madriz","Managua","Masaya","Matagalpa","Nueva Segovia","Río San Juan","Rivas","Atlántico Norte","Atlántico Sur"]
  },
  {
    code: "PA", name: "Panama", flag: "🇵🇦",
    states: ["Bocas del Toro","Chiriquí","Coclé","Colón","Darién","Herrera","Los Santos","Panamá","Panamá Oeste","Veraguas","Guna Yala","Emberá","Ngäbe-Buglé"]
  },
];

/** All Central America ISO codes for geo-detection */
export const CENTRAL_AMERICA_ISO_CODES = new Set(CENTRAL_AMERICA_COUNTRIES.map(c => c.code));

// ─── CARIBBEAN ───────────────────────────────────────────────────────────────

export const CARIBBEAN_COUNTRIES: CountryData[] = [
  { code: "AG", name: "Antigua and Barbuda", flag: "🇦🇬", states: ["Saint George","Saint John","Saint Mary","Saint Paul","Saint Peter","Saint Philip","Barbuda","Redonda"] },
  { code: "BS", name: "Bahamas", flag: "🇧🇸", states: ["New Providence","Grand Bahama","Abaco","Andros","Eleuthera","Exuma","Long Island","Cat Island","Rum Cay","San Salvador","Inagua","Mayaguana","Berry Islands","Bimini","Crooked Island"] },
  { code: "BB", name: "Barbados", flag: "🇧🇧", states: ["Christ Church","Saint Andrew","Saint George","Saint James","Saint John","Saint Joseph","Saint Lucy","Saint Michael","Saint Peter","Saint Philip","Saint Thomas"] },
  { code: "CU", name: "Cuba", flag: "🇨🇺", states: ["Pinar del Río","Artemisa","La Habana","Mayabeque","Matanzas","Cienfuegos","Villa Clara","Sancti Spíritus","Ciego de Ávila","Camagüey","Las Tunas","Holguín","Granma","Santiago de Cuba","Guantánamo","Isla de la Juventud"] },
  { code: "DM", name: "Dominica", flag: "🇩🇲", states: ["Saint Andrew","Saint David","Saint George","Saint John","Saint Joseph","Saint Luke","Saint Mark","Saint Patrick","Saint Paul","Saint Peter"] },
  { code: "DO", name: "Dominican Republic", flag: "🇩🇴", states: ["Azua","Bahoruco","Barahona","Dajabón","Distrito Nacional","Duarte","El Seibo","Elías Piña","Espaillat","Hato Mayor","Hermanas Mirabal","Independencia","La Altagracia","La Romana","La Vega","María Trinidad Sánchez","Monseñor Nouel","Monte Cristi","Monte Plata","Pedernales","Peravia","Puerto Plata","Samaná","San Cristóbal","San José de Ocoa","San Juan","San Pedro de Macorís","Sánchez Ramírez","Santiago","Santiago Rodríguez","Santo Domingo","Valverde"] },
  { code: "GD", name: "Grenada", flag: "🇬🇩", states: ["Saint Andrew","Saint David","Saint George","Saint John","Saint Mark","Saint Patrick","Carriacou and Petite Martinique"] },
  { code: "HT", name: "Haiti", flag: "🇭🇹", states: ["Artibonite","Centre","Grand'Anse","Nippes","Nord","Nord-Est","Nord-Ouest","Ouest","Sud","Sud-Est"] },
  { code: "JM", name: "Jamaica", flag: "🇯🇲", states: ["Clarendon","Hanover","Kingston","Manchester","Portland","Saint Andrew","Saint Ann","Saint Catherine","Saint Elizabeth","Saint James","Saint Mary","Saint Thomas","Trelawny","Westmoreland"] },
  { code: "KN", name: "Saint Kitts and Nevis", flag: "🇰🇳", states: ["Saint Anne Sandy Point","Saint George Basseterre","Saint George Gingerland","Saint James Windward","Saint John Capisterre","Saint John Figtree","Saint Mary Cayon","Saint Paul Capisterre","Saint Paul Charlestown","Saint Peter Basseterre","Saint Thomas Lowland","Saint Thomas Middle Island","Trinity Palmetto Point"] },
  { code: "LC", name: "Saint Lucia", flag: "🇱🇨", states: ["Anse la Raye","Canaries","Castries","Choiseul","Dennery","Gros Islet","Laborie","Micoud","Soufrière","Vieux Fort"] },
  { code: "VC", name: "Saint Vincent and the Grenadines", flag: "🇻🇨", states: ["Charlotte","Grenadines","Saint Andrew","Saint David","Saint George","Saint Patrick"] },
  { code: "SR", name: "Suriname", flag: "🇸🇷", states: ["Brokopondo","Commewijne","Coronie","Marowijne","Nickerie","Para","Paramaribo","Saramacca","Sipaliwini","Wanica"] },
  { code: "TT", name: "Trinidad and Tobago", flag: "🇹🇹", states: ["Arima","Chaguanas","Couva-Tabaquite-Talparo","Diego Martin","Mayaro","Penal-Debe","Point Fortin","Port of Spain","Princes Town","Rio Claro-Mayaro","San Fernando","San Juan-Laventille","Sangre Grande","Siparia","Tobago","Tunapuna-Piarco"] },
  { code: "PR", name: "Puerto Rico (US)", flag: "🇵🇷", states: ["San Juan","Bayamón","Carolina","Ponce","Caguas","Guaynabo","Arecibo","Toa Baja","Mayagüez","Trujillo Alto"] },
  { code: "TC", name: "Turks and Caicos", flag: "🇹🇨", states: ["Grand Turk","Providenciales","North Caicos","Middle Caicos","South Caicos","Salt Cay"] },
];

/** All Caribbean ISO codes for geo-detection */
export const CARIBBEAN_ISO_CODES = new Set(CARIBBEAN_COUNTRIES.map(c => c.code));
