/* =========================================================
   CONFIG — shared by the voting page and the committee dashboard.
   Edit this file only. Keep topic ids (P1, S1 …) stable once voting starts.
   ========================================================= */
window.CONFIG = {
  conferenceName: "13th National Public Health Conference (NPHC 2027)",
  shortName: "NPHC 2027",
  organiser: "NPHC 2027 Scientific Committee",
  tagline: "Help shape the scientific programme. Rate each proposed topic from 1 (least like) to 5 (most like).",
  deadline: "31 January 2027",                           // ← confirm
  websiteUrl: "https://www.pppkam.org.my",
  maxVoters: 150,                 // voting closes after this many voters (enforced by the Worker's VOTE_LIMIT)
  maxSuggestionsPerSession: 5,
  topicCategories: ["Health Policy, Financing & Systems", "Epidemiology, Disease Control & Health Security", "Planetary & Environmental Health", "Interagency & Healthy Settings", "Digital Health, AI & Data", "Humanities: Ageing, Mental Health & Inclusion"],
  endpoint: "https://nphc2027-vote.alfatihpahrol.workers.dev",
  likert: ["Least like","Not keen","Neutral","Like","Most like"],
  roles: ["Public Health Physician / Specialist","Clinical Specialist / Consultant","Medical Officer","Trainee (Master / DrPH / Specialist programme)","Academic / Researcher","Programme Manager / Policy Maker","Other health professional"],
  specialties: ["Public Health Medicine – Epidemiology","Public Health Medicine – Communicable Disease Control","Public Health Medicine – Non-Communicable Disease","Public Health Medicine – Health Services Management","Public Health Medicine – Environmental Health","Public Health Medicine – Occupational Health","Public Health Medicine – Family / Maternal & Child Health","Public Health Medicine – Health Promotion","Public Health Medicine – Nutrition","Family Medicine","Infectious Disease","Internal Medicine","Paediatrics","Obstetrics & Gynaecology","Psychiatry","Emergency Medicine","Geriatrics","Pathology / Microbiology","Health Informatics","Other"],
  ages: ["Under 30","30–39","40–49","50–59","60 and above"],
  years: ["Less than 5","5–10","11–20","More than 20"],
  // Topics: Scientific Committee proposals (13NPHC 2027 Scientific Programme Update: P1–P11, S1–S18)
  // plus the FIBM review (8 plenaries → P12–P19; 9 symposia → S19–S27; 7 reserve symposia → S28–S34).
  // "src" is shown to the committee only; respondents see one combined list.
  // 2 Dec 2026: 7 duplicate sets merged (P13→P1, P19→P2, P15→P4, P17→P7, S3+S22→S2, S20→S5, S23→S8);
  // earlier ratings for merged items were combined (average, rounded half up).
  // 2 Dec 2026 (committee comments): 6 categories added; P6 split (genetic surveillance P6 + disasters P20);
  // merged P9+P18→P8 (planetary health), S26+S28→S12 (digital/AI/data), S27→S18, S34→S7, S11→S10.
  sessions: [
   {
    "type": "Plenary",
    "intro": "Keynote sessions for all delegates on the conference's big themes.",
    "topics": [
     {
      "id": "P1",
      "title": "Financing health for all: who pays, who benefits and who is left behind?",
      "scope": "Health financing reform, strategic purchasing, private sector and insurance, prioritisation and financial protection on the road to UHC",
      "track": "Health Management",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "P1 + FIBM P2",
      "mergedFrom": [
       "P1",
       "P13"
      ],
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P2",
      "title": "Reimagining public health: reform, leadership, trust and the courage to act",
      "scope": "Public health reform, political economy, institutional trust and leadership",
      "track": "Health Management",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "P2 + FIBM P8",
      "mergedFrom": [
       "P2",
       "P19"
      ],
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P5",
      "title": "Resilient health systems: growing population and resources",
      "scope": "Preparedness, surge capacity and coordination across sectors for a growing population with limited resources",
      "track": "Environment / NCD",
      "src": "Scientific Committee",
      "srcCode": "P5",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P12",
      "title": "Beyond Equal Access: Addressing the Structural Determinants of Health Equity",
      "scope": "Structural inequities, social justice and equitable resource allocation",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM P1",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P14",
      "title": "When Commercial Interests Shape Public Health: Where Should We Draw the Line?",
      "scope": "Commercial determinants, regulation and corporate accountability",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM P3",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P16",
      "title": "Beyond Access: Measuring What Really Matters in Universal Health Coverage",
      "scope": "Quality, effective coverage and health system accountability",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM P5",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "P6",
      "title": "Genetic surveillance to prevent the next pandemic",
      "scope": "Genomic and pathogen surveillance, early warning and preparedness for the next pandemic",
      "track": "Environment / CDC",
      "src": "Scientific Committee",
      "srcCode": "P6 (split)",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "P20",
      "title": "Resilient health systems: disasters and emergencies",
      "scope": "Preparedness, surge capacity and coordination across sectors for floods and other disasters",
      "track": "",
      "src": "Scientific Committee",
      "srcCode": "P6 (split)",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "P8",
      "title": "Planetary health: climate change, extreme weather and health",
      "scope": "Climate trends and health impacts (heat, floods, haze, vector-borne disease); IPCC evidence and adaptation priorities; climate justice and equity",
      "track": "Environment / CDC",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "P8 + P9 + FIBM P7",
      "mergedFrom": [
       "P8",
       "P9",
       "P18"
      ],
      "cat": "Planetary & Environmental Health"
     },
     {
      "id": "P3",
      "title": "Healthy Cities: health governance beyond the health ministry",
      "scope": "Local councils, urban planning, transport and housing as drivers of health",
      "track": "Health Management",
      "src": "Scientific Committee",
      "srcCode": "P3",
      "cat": "Interagency & Healthy Settings"
     },
     {
      "id": "P4",
      "title": "Public health in the age of AI, data and digital determinants",
      "scope": "Integrated health records, predictive surveillance, algorithms and digital environments; ethics, governance and equity of data and AI",
      "track": "Digital Health",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "P4 + FIBM P4",
      "mergedFrom": [
       "P4",
       "P15"
      ],
      "cat": "Digital Health, AI & Data"
     },
     {
      "id": "P7",
      "title": "Rethinking health and social care for an ageing society",
      "scope": "Demographic transition, functional health and long-term care; preparedness, financing and coordination across sectors",
      "track": "Family Health / NCD",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "P7 + FIBM P6",
      "mergedFrom": [
       "P7",
       "P17"
      ],
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "P10",
      "title": "Beyond illness: promoting wellbeing in communities and the workplace",
      "scope": "",
      "track": "Occupational Health",
      "src": "Scientific Committee",
      "srcCode": "P10",
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "P11",
      "title": "Misinformation in IT and mental health",
      "scope": "Cyberbullying, scams and online misinformation",
      "track": "Digital Health",
      "src": "Scientific Committee",
      "srcCode": "P11",
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     }
    ]
   },
   {
    "type": "Symposium",
    "intro": "Panel sessions with several speakers on a focused theme.",
    "topics": [
     {
      "id": "S4",
      "title": "Public–private partnerships in primary and public care",
      "scope": "Shared care for NCDs, outsourcing screening",
      "track": "Health Management",
      "src": "Scientific Committee",
      "srcCode": "S4",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "S30",
      "title": "Breaking Professional Boundaries: Redesigning the Health Workforce",
      "scope": "Health workforce sustainability; task sharing and workforce innovation",
      "track": "",
      "src": "FIBM review (reserve)",
      "srcCode": "FIBM Reserve 3",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "S32",
      "title": "Why Good Evidence Fails to Become Good Policy",
      "scope": "Implementation science",
      "track": "",
      "src": "FIBM review (reserve)",
      "srcCode": "FIBM Reserve 5",
      "cat": "Health Policy, Financing & Systems"
     },
     {
      "id": "S2",
      "title": "One Health: humans, animals and environment as one system",
      "scope": "Zoonoses and AMR; integrated surveillance of potential new diseases; predicting and preventing the next pandemic; climate and health",
      "track": "CDC/Environment",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S2 + S3 + FIBM S4",
      "mergedFrom": [
       "S2",
       "S3",
       "S22"
      ],
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S9",
      "title": "NCDs beyond the clinic",
      "scope": "Tax on sugar-sweetened drinks, tobacco and vape regulation, workplace and school programmes",
      "track": "NCD",
      "src": "Scientific Committee",
      "srcCode": "S9",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S13",
      "title": "Sharing Experience : Rabies Outbreak in Kedah",
      "scope": "Lessons from the Kedah rabies outbreak response: One Health coordination, cross-border control, PEP management and community engagement.",
      "track": "CDC",
      "src": "Scientific Committee",
      "srcCode": "S13",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S14",
      "title": "Behavioural Insights in Community Preparedness in Handling Natural Disaster",
      "scope": "Applying behavioural science to improve community risk perception, early warning response, evacuation and protection of vulnerable groups in natural disasters, through inter-agency and community partnerships",
      "track": "NCD/Environment",
      "src": "Scientific Committee",
      "srcCode": "S14",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S21",
      "title": "Beyond Disease Silos: Integrating NCDs and Mental Health",
      "scope": "Shared determinants; integrated primary care; community-based interventions",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM S3",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S29",
      "title": "Can We Medicate Our Way Out of the Obesity Epidemic?",
      "scope": "Obesity and new pharmacological interventions",
      "track": "",
      "src": "FIBM review (reserve)",
      "srcCode": "FIBM Reserve 2",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S33",
      "title": "From Screening to Elimination: Closing the Gaps in the Continuum of Care",
      "scope": "Prevention and disease elimination",
      "track": "",
      "src": "FIBM review (reserve)",
      "srcCode": "FIBM Reserve 6",
      "cat": "Epidemiology, Disease Control & Health Security"
     },
     {
      "id": "S15",
      "title": "Food Safety Vs Climate Change",
      "scope": "Climate change effects on foodborne disease risk in stored crops under heat and humidity; changing pesticide and veterinary drug use; food security vs food safety trade-offs; strengthening surveillance, early warning and inter-agency food safety systems (KKM, DOA, DVS, DOF, industry)",
      "track": "Environment",
      "src": "Scientific Committee",
      "srcCode": "S15",
      "cat": "Planetary & Environmental Health"
     },
     {
      "id": "S16",
      "title": "Food Safety and Health",
      "scope": "Health promotion vs regulation vs choice for food - taking responsibility for health",
      "track": "NCD",
      "src": "Scientific Committee",
      "srcCode": "S16",
      "cat": "Planetary & Environmental Health"
     },
     {
      "id": "S17",
      "title": "Carbon Neutral City and Its Impact on Environment",
      "scope": "Concept and targets of carbon-neutral or low-carbon cities; urban strategies; co-benefits for health; role of local councils, industry and communities; Malaysian low-carbon city initiatives and lessons for Perak",
      "track": "Environment",
      "src": "Scientific Committee",
      "srcCode": "S17",
      "cat": "Planetary & Environmental Health"
     },
     {
      "id": "S18",
      "title": "Climate-resilient communities: protecting the most vulnerable",
      "scope": "Why climate change hits marginalised groups hardest; heat and occupational health; climate-resilient facilities and disaster preparedness; food and water security",
      "track": "Family Health",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S18 + FIBM S9",
      "mergedFrom": [
       "S18",
       "S27"
      ],
      "cat": "Planetary & Environmental Health"
     },
     {
      "id": "S1",
      "title": "Cities getting to zero",
      "scope": "Fast-Track Cities, ending HIV/TB/hepatitis C, partnering with NGOs and community-led services",
      "track": "CDC",
      "src": "Scientific Committee",
      "srcCode": "S1",
      "cat": "Interagency & Healthy Settings"
     },
     {
      "id": "S6",
      "title": "Health For All",
      "scope": "Health governance across all governmental and non-governmental sectors - taking ownership",
      "track": "Health Management",
      "src": "Scientific Committee",
      "srcCode": "S6",
      "cat": "Interagency & Healthy Settings"
     },
     {
      "id": "S25",
      "title": "Healthy Cities by Design, Not by Chance",
      "scope": "Urban planning and active mobility; healthy food environments; local government and health governance",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM S7",
      "cat": "Interagency & Healthy Settings"
     },
     {
      "id": "S12",
      "title": "Digital health, AI and data: from pilots to inclusive systems",
      "scope": "Telemedicine, virtual clinics and health apps; interoperability and responsible AI; data equity and invisible populations; the digital divide",
      "track": "Family Health",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S12 + FIBM S8 + FIBM Reserve 1",
      "mergedFrom": [
       "S12",
       "S26",
       "S28"
      ],
      "cat": "Digital Health, AI & Data"
     },
     {
      "id": "S5",
      "title": "Health beyond citizenship: cross-border and migrant health",
      "scope": "Foreign workers and undocumented populations; migrant health financing; ASEAN cross-border surveillance; inclusive service delivery",
      "track": "Health Management",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S5 + FIBM S2",
      "mergedFrom": [
       "S5",
       "S20"
      ],
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S7",
      "title": "Leaving no one behind: Orang Asli, indigenous and marginalised communities",
      "scope": "Orang Asli, rural and interior communities, people with disabilities (OKU) and the urban poor; indigenous communities as partners in health, not just recipients of outreach",
      "track": "Family Health",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S7 + FIBM Reserve 7",
      "mergedFrom": [
       "S7",
       "S34"
      ],
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S8",
      "title": "Ageing in place: from healthy ageing to integrated care",
      "scope": "Long-term and community-based elderly care; frailty and functional ability; integrated health and social care; caregiver support",
      "track": "Family Health",
      "src": "Scientific Committee + FIBM review",
      "srcCode": "S8 + FIBM S5",
      "mergedFrom": [
       "S8",
       "S23"
      ],
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S10",
      "title": "Mental health: from root causes to prevention across settings",
      "scope": "Root causes and prevention vs mitigation; mental health in schools, workplaces, communities and digital platforms",
      "track": "NCD",
      "src": "Scientific Committee",
      "srcCode": "S10 + S11",
      "mergedFrom": [
       "S10",
       "S11"
      ],
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S19",
      "title": "The Missing Men: Making Health Systems More Responsive to Men and Boys",
      "scope": "Men's health policy; masculinity and health-seeking behaviour; male-responsive preventive services",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM S1",
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S24",
      "title": "Growing Up Online: Protecting the Health of the Next Generation",
      "scope": "Digital harms and evidence; adolescent mental health; platform governance and regulation",
      "track": "",
      "src": "FIBM review",
      "srcCode": "FIBM S6",
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     },
     {
      "id": "S31",
      "title": "Beyond Maternal Health: Women's Health Across the Life Course",
      "scope": "Women's health beyond reproduction",
      "track": "",
      "src": "FIBM review (reserve)",
      "srcCode": "FIBM Reserve 4",
      "cat": "Humanities: Ageing, Mental Health & Inclusion"
     }
    ]
   },
   {
    "type": "Extra activities",
    "extra": true,
    "heading": "Extra activities",
    "intro": "Besides the scientific sessions, we're planning some extra activities.",
    "rateText": "Rate how interested you would be in each one.",
    "noun": "activities",
    "suggestTitle": "Suggest another activity",
    "suggestHint": "Have an idea for another activity? Add as many as you like with the + button.",
    "suggestPlaceholder": "Proposed activity",
    "topics": [
     {
      "id": "A1",
      "title": "X-Break intermission",
      "scope": "A short active break between sessions, e.g. stretching or a light energiser",
      "track": "",
      "src": "Scientific Committee",
      "srcCode": "A1"
     },
     {
      "id": "A2",
      "title": "Leadership-related talk",
      "scope": "A talk on leadership in public health by an experienced leader",
      "track": "",
      "src": "Scientific Committee",
      "srcCode": "A2"
     },
     {
      "id": "A3",
      "title": "Pocket talk during lunch",
      "scope": "A short, informal talk during the lunch break",
      "track": "",
      "src": "Scientific Committee",
      "srcCode": "A3"
     },
     {
      "id": "A4",
      "title": "Treasure hunt booth",
      "scope": "A fun treasure hunt around the exhibition booths",
      "track": "",
      "src": "Scientific Committee",
      "srcCode": "A4"
     }
    ]
   }
  ]
};
