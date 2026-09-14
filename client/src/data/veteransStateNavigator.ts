export type VeteransStateNavigatorEntry = {
  state: string;
  benefitsUrl: string;
  localHelpUrl: string;
  localModel: string;
};

// Source: Ability Village 50-State Veterans Benefits Navigator, supplied by the
// project owner and link-reviewed in September 2026. Recheck at least twice a year.
export const VETERANS_STATE_NAVIGATOR: VeteransStateNavigatorEntry[] = [
  { state: "Alabama", benefitsUrl: "https://va.alabama.gov/", localHelpUrl: "https://va.alabama.gov/", localModel: "County Veterans Service Offices; use the state site to locate your nearest office." },
  { state: "Alaska", benefitsUrl: "https://veterans.alaska.gov/", localHelpUrl: "https://veterans.alaska.gov/vso/", localModel: "Regional VSO locations plus Tribal Veteran Representatives." },
  { state: "Arizona", benefitsUrl: "https://dvs.az.gov/", localHelpUrl: "https://dvs.az.gov/services/veteran-benefits-counselors-vbcs", localModel: "State Veteran Benefits Counselors located throughout Arizona." },
  { state: "Arkansas", benefitsUrl: "https://www.veterans.arkansas.gov/", localHelpUrl: "https://www.veterans.arkansas.gov/veteran-services-map", localModel: "Interactive map for county/local Veteran services." },
  { state: "California", benefitsUrl: "https://www.calvet.ca.gov/", localHelpUrl: "https://www.cacvso.org/county-contacts/", localModel: "County Veterans Service Offices; county association directory." },
  { state: "Colorado", benefitsUrl: "https://vets.colorado.gov/", localHelpUrl: "https://vets.colorado.gov/services/county-veterans-service-offices", localModel: "County Veterans Service Offices." },
  { state: "Connecticut", benefitsUrl: "https://portal.ct.gov/dva", localHelpUrl: "https://portal.ct.gov/dva/advocacy-and-assistance", localModel: "Regional/district Veterans service officers rather than a county-only model." },
  { state: "Delaware", benefitsUrl: "https://vets.delaware.gov/", localHelpUrl: "https://vets.delaware.gov/service-officers/", localModel: "County service officers and community Veteran Service Organizations." },
  { state: "Florida", benefitsUrl: "https://www.floridavets.org/", localHelpUrl: "https://floridavets.org/locations/county-veterans-service-officers/county-veteran-service-officers/", localModel: "County Veterans Service Officers." },
  { state: "Georgia", benefitsUrl: "https://veterans.georgia.gov/", localHelpUrl: "https://veterans.georgia.gov/locations/veterans-field-service-office-near-you", localModel: "Field service offices serving counties throughout Georgia." },
  { state: "Hawaii", benefitsUrl: "https://dod.hawaii.gov/ovs/", localHelpUrl: "https://dod.hawaii.gov/ovs/contact/", localModel: "Local help is organized by island/office rather than county." },
  { state: "Idaho", benefitsUrl: "https://veterans.idaho.gov/", localHelpUrl: "https://veterans.idaho.gov/advocacy/service-officers/", localModel: "State and local service officers." },
  { state: "Illinois", benefitsUrl: "https://veterans.illinois.gov/", localHelpUrl: "https://veterans.illinois.gov/serviceoffices/vso-locator-countylist.html", localModel: "County-by-county VSO locator." },
  { state: "Indiana", benefitsUrl: "https://www.in.gov/dva/", localHelpUrl: "https://www.in.gov/dva/home/cvso-locate/index.html", localModel: "County Veterans Service Officer locator." },
  { state: "Iowa", benefitsUrl: "https://dva.iowa.gov/", localHelpUrl: "https://dva.iowa.gov/find-veteran-services", localModel: "County, state, and federal Veteran services map." },
  { state: "Kansas", benefitsUrl: "https://www.kovs.ks.gov/", localHelpUrl: "https://www.kovs.ks.gov/veteran-services/field-office-locations", localModel: "State field offices serving local areas." },
  { state: "Kentucky", benefitsUrl: "https://veterans.ky.gov/", localHelpUrl: "https://veterans.ky.gov/Benefits/Pages/Your-Benefits-Representative.aspx", localModel: "Regional benefits representatives covering Kentucky counties." },
  { state: "Louisiana", benefitsUrl: "https://vetaffairs.la.gov/", localHelpUrl: "https://vetaffairs.la.gov/locations", localModel: "Parish Veterans Service Offices rather than county offices." },
  { state: "Maine", benefitsUrl: "https://www.maine.gov/veterans/", localHelpUrl: "https://www.maine.gov/veterans/veterans-services-offices/locations", localModel: "State field offices and itinerant/local service locations." },
  { state: "Maryland", benefitsUrl: "https://veterans.maryland.gov/", localHelpUrl: "https://veterans.maryland.gov/benefits-services/how-apply-benefits", localModel: "State benefits offices; county Veterans commissions also provide local connections." },
  { state: "Massachusetts", benefitsUrl: "https://www.mass.gov/orgs/executive-office-of-veterans-services", localHelpUrl: "https://www.mass.gov/info-details/find-your-local-veterans-service-officer-vso", localModel: "Local VSOs are organized by city/town or district." },
  { state: "Michigan", benefitsUrl: "https://www.michigan.gov/mvaa", localHelpUrl: "https://www.michigan.gov/mvaa/county-filter-search-locations", localModel: "Search local Veteran services by county." },
  { state: "Minnesota", benefitsUrl: "https://mn.gov/mdva/", localHelpUrl: "https://mn.gov/mdva/contacts/", localModel: "County Veterans Service Officers and Tribal Veterans Service Officers." },
  { state: "Mississippi", benefitsUrl: "https://www.msva.ms.gov/", localHelpUrl: "https://www.msva.ms.gov/serviceofficers", localModel: "State benefits specialists and county service officers." },
  { state: "Missouri", benefitsUrl: "https://mvc.dps.mo.gov/", localHelpUrl: "https://mvc.dps.mo.gov/service/", localModel: "Veterans Service Officers and offices serving most counties." },
  { state: "Montana", benefitsUrl: "https://veterans.mt.gov/", localHelpUrl: "https://veterans.mt.gov/Veteran-Services/Veteran-Services-Program-Home", localModel: "Regional/state Veteran Service Offices rather than county offices." },
  { state: "Nebraska", benefitsUrl: "https://veterans.nebraska.gov/", localHelpUrl: "https://veterans.nebraska.gov/cvso", localModel: "County and Tribal Veterans Service Officers." },
  { state: "Nevada", benefitsUrl: "https://veterans.nv.gov/", localHelpUrl: "https://veterans.nv.gov/claims-and-assistance/veterans-service-officers/", localModel: "Regional/state Veterans Service Officers." },
  { state: "New Hampshire", benefitsUrl: "https://www.dmavs.nh.gov/veterans-services", localHelpUrl: "https://www.dmavs.nh.gov/veterans-services", localModel: "Regional/state service model; start with the Division of Veterans Services." },
  { state: "New Jersey", benefitsUrl: "https://www.nj.gov/dva/", localHelpUrl: "https://www.nj.gov/dva/veterans/services/vso/", localModel: "Veterans Service Offices serving all 21 counties." },
  { state: "New Mexico", benefitsUrl: "https://www.nmdvs.org/", localHelpUrl: "https://www.nmdvs.org/new-mexico-offices/", localModel: "Regional/state offices throughout New Mexico." },
  { state: "New York", benefitsUrl: "https://veterans.ny.gov/", localHelpUrl: "https://veterans.ny.gov/office-locations", localModel: "State offices plus county/local Veteran agencies; searchable by location." },
  { state: "North Carolina", benefitsUrl: "https://www.milvets.nc.gov/", localHelpUrl: "https://www.milvets.nc.gov/divisions/veterans-affairs/veterans-service-centers", localModel: "Regional Veteran Service Centers serving counties." },
  { state: "North Dakota", benefitsUrl: "https://www.veterans.nd.gov/", localHelpUrl: "https://www.veterans.nd.gov/about/find-a-service-officer", localModel: "County and Tribal Veterans Service Officers." },
  { state: "Ohio", benefitsUrl: "https://dvs.ohio.gov/", localHelpUrl: "https://dam.assets.ohio.gov/image/upload/dvs.ohio.gov/cvso-resources/cvso-listing.pdf", localModel: "Official county Veterans Service Office listing (PDF)." },
  { state: "Oklahoma", benefitsUrl: "https://oklahoma.gov/veterans/", localHelpUrl: "https://oklahoma.gov/veterans/veterans-services/find-a-service-officer.html", localModel: "County/local service-officer map." },
  { state: "Oregon", benefitsUrl: "https://www.oregon.gov/odva/", localHelpUrl: "https://www.oregon.gov/odva/services/pages/county-services.aspx", localModel: "County Veterans Service Offices." },
  { state: "Pennsylvania", benefitsUrl: "https://www.pa.gov/agencies/dmva/pennsylvania-veterans", localHelpUrl: "https://www.pa.gov/agencies/dmva/pennsylvania-veterans/county-director-of-veterans-affairs", localModel: "County Directors of Veterans Affairs." },
  { state: "Rhode Island", benefitsUrl: "https://vets.ri.gov/", localHelpUrl: "https://vets.ri.gov/about-us", localModel: "Small statewide system; use the Office of Veterans Services / Veterans Resource Center rather than a county VSO network." },
  { state: "South Carolina", benefitsUrl: "https://scdva.sc.gov/", localHelpUrl: "https://scdva.sc.gov/county-resources", localModel: "County Veterans Affairs offices/resources." },
  { state: "South Dakota", benefitsUrl: "https://vetaffairs.sd.gov/", localHelpUrl: "https://vetaffairs.sd.gov/veteransserviceofficers/locatevso.aspx", localModel: "County Veterans Service Officer locator." },
  { state: "Tennessee", benefitsUrl: "https://www.tn.gov/veteran/", localHelpUrl: "https://www.tn.gov/veteran/contact-us/county-veterans-services.html", localModel: "County Veterans Service Offices." },
  { state: "Texas", benefitsUrl: "https://tvc.texas.gov/", localHelpUrl: "https://tvc.texas.gov/claims/resources/", localModel: "County/local claims and Veteran Service Officer resources." },
  { state: "Utah", benefitsUrl: "https://veterans.utah.gov/", localHelpUrl: "https://veterans.utah.gov/regional-offices/", localModel: "Regional offices serving groups of counties." },
  { state: "Vermont", benefitsUrl: "https://veterans.vermont.gov/", localHelpUrl: "https://veterans.vermont.gov/office-veterans-affairs/programs-administered-office-veterans-affairs/advocacy", localModel: "Statewide accredited/certified service-officer network rather than county offices." },
  { state: "Virginia", benefitsUrl: "https://www.dvs.virginia.gov/", localHelpUrl: "https://www.dvs.virginia.gov/benefits-services/find-a-dvs-office-near-you", localModel: "State DVS offices; search by location." },
  { state: "Washington", benefitsUrl: "https://dva.wa.gov/", localHelpUrl: "https://dva.wa.gov/resources", localModel: "Filter by county and Service Officer/Claims Assistance; also includes county assistance and Tribal Veteran programs." },
  { state: "West Virginia", benefitsUrl: "https://veterans.wv.gov/", localHelpUrl: "https://veterans.wv.gov/facilities/Pages/BenefitsOffices.aspx", localModel: "Benefits offices with county coverage." },
  { state: "Wisconsin", benefitsUrl: "https://dva.wi.gov/", localHelpUrl: "https://dva.wi.gov/resources/find-my-cvso-tvso/", localModel: "County Veterans Service Officers plus Tribal Veterans Service Officers." },
  { state: "Wyoming", benefitsUrl: "https://www.wyomilitary.wyo.gov/resources/veteran/veterans-commission/", localHelpUrl: "https://www.wyomilitary.wyo.gov/resources/veteran/veterans-commission/veteran-service-officers/", localModel: "State Veteran Service Officers assigned by county/region." },
];

export const VETERANS_STATE_NAVIGATOR_LAST_REVIEWED = "September 2026";
