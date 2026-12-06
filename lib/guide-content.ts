export type GuideLocale = "en" | "si";

export interface GuideTabCopy {
  id: "about" | "prevention" | "warnings" | "recovery";
  label: string;
}

export interface GuideContent {
  badge: string;
  title: string;
  subtitle: string;
  publicationsLabel: string;
  tabs: {
    about: string;
    prevention: string;
    warnings: string;
    recovery: string;
  };
  about: {
    factsTitle: string;
    facts: { title: string; detail: string; badge: string }[];
    symptomsTitle: string;
    symptomsSubtitle: string;
    symptoms: string[];
    phasesTitle: string;
    phasesSubtitle: string;
    phases: {
      phase: string;
      title: string;
      window: string;
      tone: "amber" | "red" | "emerald";
      summary: string;
      tips: string[];
    }[];
  };
  prevention: {
    checklistTitle: string;
    checklistSubtitle: string;
    checkedSuffix: string;
    resetLabel: string;
    checklist: { id: string; label: string; detail: string }[];
    protectionTitle: string;
    protectionCards: { title: string; detail: string; tone: "blue" | "teal" | "amber" }[];
    actionsTitle: string;
    actionsSubtitle: string;
    breedingMapLabel: string;
    reportsLabel: string;
  };
  warnings: {
    alertTitle: string;
    alertSubtitle: string;
    signs: { title: string; detail: string }[];
    medsTitle: string;
    medsSubtitle: string;
    safeLabel: string;
    safeTitle: string;
    safeDetail: string;
    avoidLabel: string;
    avoidTitle: string;
    avoidDetail: string;
  };
  recovery: {
    sectionTitle: string;
    sectionSubtitle: string;
    cards: {
      id: "hydration" | "fatigue" | "rash" | "doctor";
      title: string;
      points: string[];
    }[];
  };
  footer: {
    title: string;
    disclaimer: string;
    linkLabel: string;
  };
}

export const GUIDE_CONTENT: Record<GuideLocale, GuideContent> = {
  en: {
    badge: "Public Health Guide",
    title: "Dengue Fever: Prevention, Warning Signs & Recovery",
    subtitle:
      "Clear, actionable guidance on how dengue spreads, weekly breeding-site prevention, urgent hospital warning signs, and recovery care after dengue fever.",
    publicationsLabel: "Publications",
    tabs: {
      about: "About Dengue",
      prevention: "Prevention",
      warnings: "Warning Signs",
      recovery: "After Dengue",
    },
    about: {
      factsTitle: "Key Facts",
      facts: [
        {
          badge: "Daytime Biter",
          title: "Early Morning & Late Afternoon",
          detail:
            "Aedes mosquitoes bite mainly during daylight hours indoors and around shaded yards.",
        },
        {
          badge: "Clean Water",
          title: "7–10 Day Breeding Cycle",
          detail:
            "Eggs hatch in clean, stagnant rainwater inside artificial containers. A weekly sweep breaks the cycle.",
        },
        {
          badge: "4 Serotypes",
          title: "Repeat Infection Raises Risk",
          detail:
            "Immunity to one serotype (DENV-1 to 4) does not protect against the other three, raising DHF risk.",
        },
      ],
      symptomsTitle: "Common Symptoms (Days 4–10 After Bite)",
      symptomsSubtitle: "Seek medical advice if high fever lasts more than 48 hours",
      symptoms: [
        "Sudden high fever (39–40°C)",
        "Severe frontal headache",
        "Pain behind the eyes",
        "Muscle & joint pain",
        "Nausea or vomiting",
        "Skin flushing or mild rash",
      ],
      phasesTitle: "Three Clinical Phases of Dengue",
      phasesSubtitle: "Knowing which phase a patient is in prevents fatal delays",
      phases: [
        {
          phase: "Phase 1",
          title: "Febrile Phase",
          window: "Days 1–3 (up to 7)",
          tone: "amber",
          summary: "High fever, severe aches, and dehydration risk. Rest, hydrate, and get an FBC test on Day 2–3.",
          tips: ["Use Paracetamol only for fever", "Drink water, ORS, or king coconut water"],
        },
        {
          phase: "Phase 2",
          title: "Critical Phase",
          window: "Days 3–7 · High Risk",
          tone: "red",
          summary:
            "Often starts just as fever drops. Plasma leakage and sharp platelet drops can occur even when temperature normalizes.",
          tips: ["Watch closely for abdominal pain or vomiting", "Seek urgent hospital admission if warning signs appear"],
        },
        {
          phase: "Phase 3",
          title: "Recovery Phase",
          window: "Days 7+",
          tone: "emerald",
          summary:
            "Leaked fluid returns to circulation, appetite improves, and platelets stabilize. Itchy recovery rash may appear.",
          tips: ["Continue fluids and light nutritious meals", "Resume physical activity gradually"],
        },
      ],
    },
    prevention: {
      checklistTitle: "Weekly 30-Minute Breeding Site Checklist",
      checklistSubtitle: "Check every week at home, schools, and workplaces",
      checkedSuffix: "checked",
      resetLabel: "Reset",
      checklist: [
        {
          id: "pots",
          label: "Empty & scrub flower pot saucers and vases",
          detail: "Scrubbing removes mosquito eggs stuck to inner walls.",
        },
        {
          id: "discarded",
          label: "Clear discarded tyres, tins, bottles & coconut shells",
          detail: "Keep or dispose upside-down and under cover.",
        },
        {
          id: "gutters",
          label: "Unblock roof gutters and roadside storm drains",
          detail: "Ensure rainwater flows freely without pooling.",
        },
        {
          id: "tanks",
          label: "Seal water storage tanks, barrels & drums",
          detail: "Use tight lids or fine mosquito-proof mesh.",
        },
        {
          id: "trays",
          label: "Wipe fridge & water dispenser drip trays",
          detail: "Clean hidden indoor condensation trays weekly.",
        },
        {
          id: "construction",
          label: "Drain construction pits, slabs & yard tarps",
          detail: "Remove stagnant rainwater or apply approved larvicide.",
        },
      ],
      protectionTitle: "Personal & Community Protection",
      protectionCards: [
        {
          title: "Daytime Repellents & Clothing",
          detail: "Wear light-colored long sleeves and use skin repellents during morning and afternoon hours.",
          tone: "blue",
        },
        {
          title: "Mosquito Nets & Window Mesh",
          detail: "Fever patients should sleep under a net day and night so mosquitoes cannot spread the virus.",
          tone: "teal",
        },
        {
          title: "Spot & Report Breeding Risk",
          detail: "Inspect shared drains and construction sites, and report hazards to health teams early.",
          tone: "amber",
        },
      ],
      actionsTitle: "Field Surveillance Tools",
      actionsSubtitle: "View mapped breeding hotspots or citizen photo submissions.",
      breedingMapLabel: "Breeding Areas Map",
      reportsLabel: "Citizen Reports",
    },
    warnings: {
      alertTitle: "Emergency Warning Signs — Go to Hospital Immediately",
      alertSubtitle: "Stay alert around Days 3–7 especially as fever begins to subside",
      signs: [
        {
          title: "Severe Abdominal Pain",
          detail: "Persistent stomach pain or tenderness when touched.",
        },
        {
          title: "Persistent Vomiting",
          detail: "Repeated vomiting or inability to hold down oral fluids.",
        },
        {
          title: "Extreme Drowsiness or Restlessness",
          detail: "Unusual sleepiness, confusion, or sudden irritability.",
        },
        {
          title: "Reduced Urine Output",
          detail: "Passing very little urine or dark urine over several hours.",
        },
        {
          title: "Unusual Bleeding",
          detail: "Gum/nose bleeding, blood in vomit/stool, or heavy/early menstrual bleeding.",
        },
        {
          title: "Cold, Clammy Skin",
          detail: "Pale, cold hands or feet with sudden weakness as fever drops.",
        },
      ],
      medsTitle: "Medication Safety Rules",
      medsSubtitle: "Critical during fever and early recovery",
      safeLabel: "Safe (Doctor-Advised)",
      safeTitle: "Paracetamol Only",
      safeDetail: "Take prescribed Paracetamol doses and use lukewarm sponging for comfort.",
      avoidLabel: "Strictly Avoid",
      avoidTitle: "Aspirin, Ibuprofen & Other NSAIDs",
      avoidDetail: "Ibuprofen, Diclofenac, Mefenamic acid, Aspirin, and unprescribed steroids raise severe bleeding risk.",
    },
    recovery: {
      sectionTitle: "Care After Dengue Fever",
      sectionSubtitle: "Practical recovery guidance once hospital discharge or fever clearance is reached",
      cards: [
        {
          id: "hydration",
          title: "Hydration & Balanced Nutrition",
          points: [
            "Keep drinking plain water, king coconut water, ORS, and warm soups steadily.",
            "Eat light protein- and iron-rich meals (lentils, greens, eggs, fruit) as appetite returns.",
            "Avoid greasy, very spicy, or ultra-processed foods early in recovery.",
          ],
        },
        {
          id: "fatigue",
          title: "Rest & Post-Viral Fatigue",
          points: [
            "Weakness, joint aches, low mood, and temporary mild hair fall can last 2–4 weeks.",
            "Prioritize sleep and return to work, school, or exercise step by step.",
            "Avoid heavy exertion until your strength fully stabilizes.",
          ],
        },
        {
          id: "rash",
          title: "Recovery Rash & Follow-Up Checks",
          points: [
            "An itchy red-and-white rash on palms and soles is common during fluid recovery.",
            "Keep skin cool; ask a doctor before applying medicated creams.",
            "Complete any scheduled follow-up Full Blood Count (FBC) tests.",
          ],
        },
        {
          id: "doctor",
          title: "When to See a Doctor Again",
          points: [
            "Return promptly if fever comes back after initially settling.",
            "Seek urgent care for chest pain, shortness of breath, or persistent dizziness.",
            "Report yellowing of eyes or signs of a secondary infection.",
          ],
        },
      ],
    },
    footer: {
      title: "External Reference & Medical Note",
      disclaimer:
        "Educational summary referencing Sri Lanka dengue guidelines. Always consult a qualified physician for medical diagnosis and treatment.",
      linkLabel: "dengue.health.gov.lk/publications",
    },
  },
  si: {
    badge: "මහජන සෞඛ්‍ය මාර්ගෝපදේශය",
    title: "ඩෙංගු උණ: වැළැක්වීම, අනතුරු ඇඟවීම් සහ පසු සත්කාර",
    subtitle:
      "ඩෙංගු රෝගය පැතිරෙන ආකාරය, සතිපතා මදුරු බෝවන ස්ථාන ඉවත් කිරීම, හදිසි රෝහල් අනතුරු ඇඟවීමේ ලක්ෂණ සහ සුවය ලැබීමෙන් පසු සත්කාර පිළිබඳ සරල මගපෙන්වීම.",
    publicationsLabel: "ප්‍රකාශන",
    tabs: {
      about: "ඩෙංගු ගැන",
      prevention: "වළක්වා ගැනීම",
      warnings: "අනතුරු ඇඟවීම්",
      recovery: "පසු සත්කාර",
    },
    about: {
      factsTitle: "මූලික කරුණු",
      facts: [
        {
          badge: "දිවා කාලයේ දෂ්ටනය",
          title: "උදෑසන සහ සවස් කාලය",
          detail:
            "ඊඩිස් (Aedes) මදුරුවන් ප්‍රධාන වශයෙන් දිවා කාලයේදී නිවෙස් තුළ සහ අවට දෂ්ට කරයි.",
        },
        {
          badge: "පිරිසිදු ජලය",
          title: "දින 7–10 බෝවීමේ චක්‍රය",
          detail:
            "පිරිසිදු එකතු වූ වැසි ජලයේ බිත්තර දමයි. සතියකට වරක් පරීක්ෂා කිරීමෙන් මදුරු චක්‍රය බිඳ දැමිය හැක.",
        },
        {
          badge: "වෛරස් ප්‍රභේද 4",
          title: "නැවත වැළඳීමේ අවදානම",
          detail:
            "එක් ප්‍රභේදයකින් සුව වූ පසු අනෙක් ප්‍රභේද 3න් ආරක්ෂාවක් නොලැබෙන අතර ඩෙංගු රක්තපාත උණ අවදානම වැඩි වේ.",
        },
      ],
      symptomsTitle: "පොදු රෝග ලක්ෂණ (දෂ්ටනයෙන් දින 4–10 පසු)",
      symptomsSubtitle: "පැය 48කට වඩා තද උණ පවතී නම් වෛද්‍ය උපදෙස් ලබාගන්න",
      symptoms: [
        "හදිසි තද උණ (39–40°C)",
        "තද හිසරදය",
        "ඇස් පිටුපස වේදනාව",
        "මස්පිඩු සහ හන්දි වේදනාව",
        "ඔක්කාරය හෝ වමනය",
        "සම රතුවීම හෝ කුෂ්ඨ ඇතිවීම",
      ],
      phasesTitle: "ඩෙංගු රෝගයේ අවධි තුන",
      phasesSubtitle: "රෝගී අවධිය හඳුනා ගැනීම ජීවිත අවදානම වළක්වයි",
      phases: [
        {
          phase: "අවධිය 1",
          title: "උණ අවධිය (Febrile)",
          window: "දින 1–3 (දින 7 දක්වා)",
          tone: "amber",
          summary:
            "තද උණ, ඇඟපත වේදනාව සහ විජලන අවදානම. විවේකය, දියර පානය සහ දින 2–3 දී FBC රුධිර පරීක්ෂාව වැදගත් වේ.",
          tips: ["උණ සඳහා පැරසිටමෝල් පමණක් භාවිතා කරන්න", "ජලය, ජීවනී (ORS) හෝ තැඹිලි පානය කරන්න"],
        },
        {
          phase: "අවධිය 2",
          title: "අවදානම් අවධිය (Critical)",
          window: "දින 3–7 · ඉහළ අවදානම",
          tone: "red",
          summary:
            "බොහෝ විට උණ බසින විටම ආරම්භ වේ. උණ අඩු වුවද රුධිර වාහිනී වලින් ප්ලාස්මා කාන්දුවීම සහ රුධිර පට්ටිකා පහත වැටීම සිදුවිය හැක.",
          tips: ["බඩේ වේදනාව හෝ නොනවතින වමනය ගැන අවධානයෙන් සිටින්න", "අනතුරු ලක්ෂණ ඇත්නම් වහාම රෝහල්ගත වන්න"],
        },
        {
          phase: "අවධිය 3",
          title: "සුවවීමේ අවධිය (Recovery)",
          window: "දින 7+",
          tone: "emerald",
          summary:
            "කාන්දු වූ දියර නැවත රුධිරයට උරාගෙන ආහාර රුචිය ඇතිවේ. අත්ලේ සහ යටිපතුලේ කැසීම සහිත කුෂ්ඨයක් මතු විය හැක.",
          tips: ["දියර සහ පෝෂ්‍යදායී සැහැල්ලු ආහාර දිගටම ගන්න", "වෙහෙසකර කටයුතු වලට ක්‍රමයෙන් යොමුවන්න"],
        },
      ],
    },
    prevention: {
      checklistTitle: "සතිපතා මිනිත්තු 30ක මදුරු බෝවන ස්ථාන පරීක්ෂාව",
      checklistSubtitle: "නිවසේ, පාසලේ සහ සේවා ස්ථානයේ සෑම සතියකම පරීක්ෂා කරන්න",
      checkedSuffix: "සම්පූර්ණයි",
      resetLabel: "යළි සකසන්න",
      checklist: [
        {
          id: "pots",
          label: "මල් පෝච්චි තැටි සහ මල් බඳුන් හිස් කර අතුල්ලා සෝදන්න",
          detail: "බඳුන් බිත්තිවල ඇලී ඇති මදුරු බිත්තර ඉවත් කිරීමට අතුල්ලා සේදීම අවශ්‍යයි.",
        },
        {
          id: "discarded",
          label: "ඉවතලන ටයර්, ටින්, බෝතල් සහ පොල් කටු ඉවත් කරන්න",
          detail: "ජලය රැඳීම වැළැක්වීමට මුනින් අතට හරවා හෝ ආවරණය කර තබන්න.",
        },
        {
          id: "gutters",
          label: "වැහි පීලි සහ අවහිර වූ කාණු පිරිසිදු කරන්න",
          detail: "වැසි ජලය බාධාවකින් තොරව බැස යාමට සලස්වන්න.",
        },
        {
          id: "tanks",
          label: "ජල ටැංකි, බැරල් සහ බූලි තදින් වසා තබන්න",
          detail: "මදුරුවන්ට ඇතුළු විය නොහැකි පියන් හෝ දැල් ආවරණ භාවිතා කරන්න.",
        },
        {
          id: "trays",
          label: "ශීතකරණ සහ ජල බෙදාහැරීම් යන්ත්‍රවල තැටි පිරිසිදු කරන්න",
          detail: "නිවස තුළ සැඟවුණු ජල තැටි සතිපතා පිස දමන්න.",
        },
        {
          id: "construction",
          label: "ඉදිකිරීම් වලවල්, ස්ලැබ් සහ ටාපෝලින් වල ජලය ඉවත් කරන්න",
          detail: "එකතු වන වැසි ජලය බැස යවන්න හෝ අනුමත කීටනාශක යොදන්න.",
        },
      ],
      protectionTitle: "පුද්ගලික සහ ප්‍රජා ආරක්ෂාව",
      protectionCards: [
        {
          title: "දිවා කාලයේ මදුරු විකර්ෂක සහ ඇඳුම්",
          detail: "උදේ සහ සවස් කාලයේදී අත් දිග ඇඳුම් ඇඳ නිරාවරණය වූ සමේ මදුරු විකර්ෂක ආලේප කරන්න.",
          tone: "blue",
        },
        {
          title: "මදුරු දැල් සහ ජනෙල් ආවරණ",
          detail: "උණ ඇති රෝගීන් දිවා රාත්‍රී දෙකෙහිම මදුරු දැලක් තුළ නිදා ගැනීමෙන් අන් අයට පැතිරීම වළක්වයි.",
          tone: "teal",
        },
        {
          title: "බෝවන ස්ථාන හඳුනාගෙන දැනුම් දෙන්න",
          detail: "පොදු කාණු සහ ඉදිකිරීම් ස්ථාන පරීක්ෂා කර සෞඛ්‍ය කණ්ඩායම් වෙත වාර්තා කරන්න.",
          tone: "amber",
        },
      ],
      actionsTitle: "ක්ෂේත්‍ර නිරීක්ෂණ මෙවලම්",
      actionsSubtitle: "සිතියම්ගත මදුරු බෝවන කලාප හෝ මහජන ඡායාරූප වාර්තා බලන්න.",
      breedingMapLabel: "බෝවන ස්ථාන සිතියම",
      reportsLabel: "මහජන වාර්තා",
    },
    warnings: {
      alertTitle: "හදිසි අනතුරු ඇඟවීමේ ලක්ෂණ — වහාම රෝහලට යන්න",
      alertSubtitle: "විශේෂයෙන් උණ බසින දින 3–7 කාලය තුළ දැඩි අවධානයෙන් සිටින්න",
      signs: [
        {
          title: "තද බඩේ වේදනාව",
          detail: "නොනවතින උදර වේදනාව හෝ බඩ ඇල්ලීමේදී ඇතිවන වේදනාව.",
        },
        {
          title: "නොනවතින වමනය",
          detail: "දියර හෝ ආහාර රඳවා ගැනීමට නොහැකි තරමට දිගටම වමනය යාම.",
        },
        {
          title: "අධික නිදිමත හෝ නොසන්සුන් බව",
          detail: "අසාමාන්‍ය ලෙස නිදිමත ගතිය, කලබලකාරී බව හෝ සිහි මද ගතිය.",
        },
        {
          title: "මුත්‍රා පිටවීම අඩුවීම",
          detail: "පැය කිහිපයක් තුළ මුත්‍රා පිටවීම ඉතා අඩු වීම හෝ තද පැහැ ගැන්වීම.",
        },
        {
          title: "අසාමාන්‍ය රුධිර වහනය",
          detail: "විදුරුමස්/නාසයෙන් ලේ ගැලීම, වමනය/මල සමඟ ලේ පිටවීම හෝ අධික ඔසප් රුධිර වහනය.",
        },
        {
          title: "අත්පා සීතල වීම",
          detail: "උණ බසින විට සම සුදුමැලි වී අත් සහ පාද සීතල වී දැඩි දුර්වලතාවයක් දැනීම.",
        },
      ],
      medsTitle: "ඖෂධ භාවිතයේ ආරක්ෂිත නීති",
      medsSubtitle: "උණ පවතින සහ මුල් සුවවීමේ කාලයේදී ඉතා වැදගත් වේ",
      safeLabel: "ආරක්ෂිතයි (වෛද්‍ය උපදෙස් මත)",
      safeTitle: "පැරසිටමෝල් පමණයි",
      safeDetail: "වෛද්‍යවරයා නියම කළ මාත්‍රාවෙන් පැරසිටමෝල් පමණක් ගන්න. මඳ උණුසුම් ජලයෙන් තැවීම සුදුසුයි.",
      avoidLabel: "සම්පූර්ණයෙන් වළකින්න",
      avoidTitle: "ඇස්ප්‍රින්, අයිබියුප්‍රොෆෙන් සහ අනෙකුත් NSAID ඖෂධ",
      avoidDetail: "Ibuprofen, Diclofenac, Mefenamic acid, Aspirin සහ වෛද්‍ය උපදෙස් නොමැති ස්ටෙරොයිඩ් දරුණු රුධිර වහන අවදානම වැඩි කරයි.",
    },
    recovery: {
      sectionTitle: "ඩෙංගු උණෙන් පසු සත්කාර",
      sectionSubtitle: "රෝහලෙන් පිටවීමෙන් හෝ උණ සුවවීමෙන් පසු අනුගමනය කළ යුතු පියවර",
      cards: [
        {
          id: "hydration",
          title: "දියර පානය සහ පෝෂණය",
          points: [
            "පිරිසිදු ජලය, තැඹිලි, ජීවනී (ORS) සහ උණුසුම් සුප් නොකඩවා පානය කරන්න.",
            "ආහාර රුචිය ඇති වූ පසු පරිප්පු, පලා වර්ග, බිත්තර, පලතුරු වැනි සැහැල්ලු පෝෂ්‍යදායී ආහාර ගන්න.",
            "මුල් දිනවල අධික තෙල් සහ කුළුබඩු සහිත ආහාර වලින් වළකින්න.",
          ],
        },
        {
          id: "fatigue",
          title: "විවේකය සහ පසු විඩාව",
          points: [
            "සති 2–4ක් දක්වා ඇඟපත තෙහෙට්ටුව, හන්දි වේදනාව සහ සුළු හිසකෙස් හැලීමක් ඇතිවිය හැක.",
            "ප්‍රමාණවත් නින්දක් ලබාගෙන පාසල්, රැකියා සහ ව්‍යායාම වලට ක්‍රමයෙන් යොමුවන්න.",
            "ශරීර ශක්තිය සම්පූර්ණයෙන්ම යථා තත්ත්වයට පත්වන තුරු අධික වෙහෙසින් වළකින්න.",
          ],
        },
        {
          id: "rash",
          title: "සුවවීමේ කුෂ්ඨය සහ පසු පරීක්ෂණ",
          points: [
            "අත්ලේ සහ යටිපතුලේ කැසීම සහිත රතු-සුදු ලප ඇතිවීම සුවවීමේ සාමාන්‍ය ලක්ෂණයකි.",
            "සම සිසිල්ව තබා ගන්න; වෛද්‍ය උපදෙස් නොමැතිව ආලේපන ගැල්වීමෙන් වළකින්න.",
            "වෛද්‍යවරයා නියම කළ පසු විපරම් FBC රුධිර පරීක්ෂණ සම්පූර්ණ කරන්න.",
          ],
        },
        {
          id: "doctor",
          title: "නැවත වෛද්‍යවරයෙකු හමුවිය යුතු අවස්ථා",
          points: [
            "උණ අඩු වී දින කිහිපයකින් නැවත උණ ඇති වුවහොත් වහාම වෛද්‍යවරයෙකු හමුවන්න.",
            "පපුවේ වේදනාව, හුස්ම ගැනීමේ අපහසුතාව හෝ නොනවතින කරකැවිල්ල ඇත්නම් රෝහල් ප්‍රතිකාර ගන්න.",
            "ඇස් කහ පැහැ ගැන්වීම හෝ ද්විතියික ආසාදන ලක්ෂණ ඇත්නම් දැනුම් දෙන්න.",
          ],
        },
      ],
    },
    footer: {
      title: "බාහිර මූලාශ්‍ර සහ වෛද්‍ය සටහන",
      disclaimer:
        "ශ්‍රී ලංකාවේ ප්‍රකාශිත ඩෙංගු මාර්ගෝපදේශ ඇසුරින් සැකසූ දැනුවත් කිරීමේ සාරාංශයකි. රෝග විනිශ්චය සහ ප්‍රතිකාර සඳහා සැමවිටම සුදුසුකම් ලත් වෛද්‍යවරයෙකුගෙන් උපදෙස් ලබාගන්න.",
      linkLabel: "dengue.health.gov.lk/publications",
    },
  },
};
