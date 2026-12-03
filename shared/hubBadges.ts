export type HubBadgeRecord = { id:string; src:string; alt:string; width:number; height:number; filename:string };

/** Exact user-supplied hub artwork; not professional verification or certification. */
export const HUB_BADGES: Record<string,HubBadgeRecord> = {
  "faith": { id: "faith", src: "/manus-storage/public/faith-badge_ac8ef5be.webp", alt: "Ability Village Faith Hub badge with a lantern symbol for spiritual support", width: 640, height: 640, filename: "Faith Support - Badge.png" },
  "finance": { id: "finance", src: "/manus-storage/public/finance-badge_b2f2edf1.webp", alt: "Ability Village Finance Hub badge with household budgeting artwork", width: 640, height: 640, filename: "Finance - Badge.png" },
  "dentistry": {
    "id": "dentistry",
    "src": "/manus-storage/dentistry-hub-badge_4471d081.webp",
    "alt": "Accessible Dental Care hub artwork supplied by Ability Village",
    "width": 217,
    "height": 217,
    "filename": "Accessible_Dental_Care.png"
  },
  "childrens-education": {
    "id": "childrens-education",
    "src": "/manus-storage/childrens-education-hub-badge_d94da0f4.webp",
    "alt": "Children’s Education & Resources hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Childrens_Education_and_Resources_Hub.png"
  },
  "technology": {
    "id": "technology",
    "src": "/manus-storage/technology-hub-badge_f67a407a.webp",
    "alt": "Assistive Technology & Communication hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Assistive_Technology_and_Communication.png"
  },
  "autism-neurodiversity": {
    "id": "autism-neurodiversity",
    "src": "/manus-storage/autism-neurodiversity-hub-badge_935e0aea.webp",
    "alt": "Autism & Neurodiversity hub artwork supplied by Ability Village",
    "width": 303,
    "height": 303,
    "filename": "Autism_and_Neurodiversity.png"
  },
  "medical-tourism": {
    "id": "medical-tourism",
    "src": "/manus-storage/medical-tourism-hub-badge_6124bdbf.webp",
    "alt": "Accessible Travel & Medical Travel hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Care_Travel_Planning.png"
  },
  "caregivers": {
    "id": "caregivers",
    "src": "/manus-storage/caregivers-hub-badge_8bfecfde.webp",
    "alt": "Caregiver Support hub artwork supplied by Ability Village",
    "width": 217,
    "height": 217,
    "filename": "Caregivers.png"
  },
  "education": {
    "id": "education",
    "src": "/manus-storage/education-hub-badge_531b64c4.webp",
    "alt": "Special Education & School Support hub artwork supplied by Ability Village",
    "width": 218,
    "height": 218,
    "filename": "Education_and_School_Support.png"
  },
  "fitness-movement": {
    "id": "fitness-movement",
    "src": "/manus-storage/fitness-movement-hub-badge_c8aace36.webp",
    "alt": "Fitness & Movement hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Fitness_and_Movement.png"
  },
  "foster-care": {
    "id": "foster-care",
    "src": "/manus-storage/foster-care-hub-badge_ea8d6563.webp",
    "alt": "Foster & Adoptive Families hub artwork supplied by Ability Village",
    "width": 219,
    "height": 219,
    "filename": "Foster_and_Adoptive_Families.png"
  },
  "funding": {
    "id": "funding",
    "src": "/manus-storage/funding-hub-badge_72487e3b.webp",
    "alt": "Disability Funding & Benefits hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Funding_and_Benefits.png"
  },
  "gardening": {
    "id": "gardening",
    "src": "/manus-storage/gardening-hub-badge_841ebadb.webp",
    "alt": "Gardening hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Gardening_and_Gardens4Us.png"
  },
  "health-nutrition": {
    "id": "health-nutrition",
    "src": "/manus-storage/health-nutrition-hub-badge_61d41cb7.webp",
    "alt": "Health & Nutrition hub artwork supplied by Ability Village",
    "width": 217,
    "height": 217,
    "filename": "Health_and_Nutrition.png"
  },
  "housing": {
    "id": "housing",
    "src": "/manus-storage/housing-hub-badge_9453fd84.webp",
    "alt": "Housing & Independent Living hub artwork supplied by Ability Village",
    "width": 217,
    "height": 217,
    "filename": "Housing_and_Independent_Living.png"
  },
  "mens-health": {
    "id": "mens-health",
    "src": "/manus-storage/mens-health-hub-badge_5d33b88a.webp",
    "alt": "Men’s Health hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Mens_Health.png"
  },
  "mental-health-trauma": {
    "id": "mental-health-trauma",
    "src": "/manus-storage/mental-health-trauma-hub-badge_b8764725.webp",
    "alt": "Mental Health & Trauma hub artwork supplied by Ability Village",
    "width": 218,
    "height": 218,
    "filename": "Mental_Health_and_Trauma.png"
  },
  "new-roots": {
    "id": "new-roots",
    "src": "/manus-storage/new-roots-hub-badge_661c4c78.webp",
    "alt": "New Roots — Newcomer Support hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "New_Roots_Newcomer_Support.png"
  },
  "parents": {
    "id": "parents",
    "src": "/manus-storage/parents-hub-badge_9497c09c.webp",
    "alt": "Parents & Families hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Parents_and_Families.png"
  },
  "advocates": {
    "id": "advocates",
    "src": "/manus-storage/advocates-hub-badge_03aea9c3.webp",
    "alt": "Disability Rights & Advocacy hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Rights_and_Advocacy.png"
  },
  "santa-kindness": {
    "id": "santa-kindness",
    "src": "/manus-storage/santa-kindness-hub-badge_4a7cdb1a.webp",
    "alt": "Santa, Kindness & Inclusion hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Santa_Kindness_and_Inclusion.png"
  },
  "self-advocates": {
    "id": "self-advocates",
    "src": "/manus-storage/self-advocates-hub-badge_2462612a.webp",
    "alt": "Neurodivergent Adults & Self-Advocacy hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Self_Advocacy.png"
  },
  "travel-recreation": {
    "id": "travel-recreation",
    "src": "/manus-storage/travel-recreation-hub-badge_dc6d1848.webp",
    "alt": "Travel & Recreation hub artwork supplied by Ability Village",
    "width": 219,
    "height": 219,
    "filename": "Travel_and_Recreation.png"
  },
  "veterans": {
    "id": "veterans",
    "src": "/manus-storage/veterans-hub-badge_3e5aae9e.webp",
    "alt": "Veterans & Military Families hub artwork supplied by Ability Village",
    "width": 217,
    "height": 217,
    "filename": "Veterans_and_Military_Families.png"
  },
  "volunteers": {
    "id": "volunteers",
    "src": "/manus-storage/volunteers-hub-badge_e774425f.webp",
    "alt": "Volunteer & Contribute hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Volunteering_and_Contributing.png"
  },
  "wandering-safety": {
    "id": "wandering-safety",
    "src": "/manus-storage/wandering-safety-hub-badge_1dda9317.webp",
    "alt": "Wandering & Elopement Safety hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Wandering_and_Elopement_Safety.png"
  },
  "womens-health": {
    "id": "womens-health",
    "src": "/manus-storage/womens-health-hub-badge_60d274f6.webp",
    "alt": "Women’s Health & Pregnancy hub artwork supplied by Ability Village",
    "width": 211,
    "height": 211,
    "filename": "Womens_Health_and_Maternal_Support.png"
  },
  "communication-accessibility": {
    "id": "communication-accessibility",
    "src": "/manus-storage/communication-accessibility-hub-badge_c8dda40b.webp",
    "alt": "Communication & Accessibility hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Communication_and_Accessibility.png"
  },
  "brain-health": {
    "id": "brain-health",
    "src": "/manus-storage/brain-health-hub-badge_5d17cf55.webp",
    "alt": "Brain Health hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Brain_Health_Hub.png"
  },
  "kinship-care": {
    "id": "kinship-care",
    "src": "/manus-storage/kinship-care-hub-badge_cdd889b8.webp",
    "alt": "Kinship Care hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Kinship_Care.png"
  },
  "emotional-sensory-support": {
    "id": "emotional-sensory-support",
    "src": "/manus-storage/emotional-sensory-support-hub-badge_ed647b84.webp",
    "alt": "Emotional Regulation & Sensory Support hub artwork supplied by Ability Village",
    "width": 640,
    "height": 640,
    "filename": "Emotional_Regulation_and_Sensory_Support.png"
  }
};

export function getHubBadge(hubId:string) { return Object.prototype.hasOwnProperty.call(HUB_BADGES,hubId) ? HUB_BADGES[hubId] : undefined; }
