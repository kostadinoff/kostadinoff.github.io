/* ============================================================================
   Teaching materials — single source of truth
   ----------------------------------------------------------------------------
   Shape:

     TEACHING_DATA = {
       updated: "YYYY-MM-DD",
       disciplines: [
         {
           id:    "slug",                    // stable, used in URLs (#slug)
           title: "Discipline name",
           blurb: "One sentence describing the discipline.",
           languages: [
             {
               code:  "en" | "bg",           // any code is allowed
               label: "English",
               years: [
                 {
                   id:    "2025-2026",       // unique within the language
                   label: "2025/2026",       // the academic year — the only
                                             // level between language and
                                             // the two collections
                   note:  "optional line shown under the heading",
                   lectures: [ item, ... ],  // lecture slides
                   handouts: [ item, ... ]   // student handouts
                 }
               ]
             }
           ]
         }
       ]
     }

   An `item` is:

     {
       title:       "Class 1 — Definition and Scope",
       description: "What the material covers.",
       tags:        ["demography", "colloquium"],
       date:        "2025-09-30",     // upload / publication date
       version:     "1.0",            // bump when you replace the file
       files:       [ { label: "Slides (PDF)", href: "path/to.pdf", kind: "pdf" } ],
       links:       [ { label: "NotebookLM", href: "https://..." } ]   // optional
     }

   Academic years
   --------------
   The academic year is the only grouping between a language and the two
   collections — there is deliberately no "year of study" level. The page has
   an academic-year selector which opens on the most recent year that actually
   has materials, so nothing goes stale in September.

   To publish 2026/2027 materials, add a new block with label "2026/2027"
   *alongside* the 2025/2026 one. Do not delete the old block: past cohorts
   stay browsable as an archive, and that is the point.

   Adding material = adding an object here. Nothing else needs to change:
   search, filtering, counts, and ordering are all derived at runtime.
   ========================================================================== */

window.TEACHING_DATA = {
  updated: "2026-12-24",

  /* The year currently being taught. Used only for labelling — the filter
     itself opens on the newest academic year that has materials. */
  currentAcademicYear: "2026/2027",

  disciplines: [
    /* ---------------------------------------------------------------- */
    {
      id: "social-medicine",
      title: "Social medicine",
      blurb:
        "Practical classes for medical students: determinants of health, demography, health systems, and the organisation of care.",
      languages: [
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Practical classes for the English-language medical programme.",
              lectures: [
                {
                  title: "Class 1 · Social medicine — definition and scope",
                  description:
                    "What social medicine studies, how it differs from clinical medicine, and the place of population thinking in practice.",
                  tags: ["introduction", "scope"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-01.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 2 · Methods for sociological research in medicine",
                  description:
                    "Survey design, sampling, interviewing, and the interpretation of sociological data in health research.",
                  tags: ["methods", "surveys", "research design"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-02.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 3 · Demography indices",
                  description:
                    "Natality, mortality, natural increase, fertility and life expectancy — how they are computed and what they mean.",
                  tags: ["demography", "indicators"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-03.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 4 · Risk factors and causality. Measurement of disease and exposure",
                  description:
                    "Prevalence and incidence, measures of association, and the criteria used to argue from association to cause.",
                  tags: ["epidemiology", "causality", "risk"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-04.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 5 · Burden of disease — medico-social aspects",
                  description:
                    "DALYs, YLL and YLD, and how burden-of-disease estimates are used to set health priorities.",
                  tags: ["burden of disease", "DALY", "priorities"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-05.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 6 · Primary health care. Outpatient care. GP functions",
                  description:
                    "The structure of primary care, the gatekeeping role of the general practitioner, and outpatient service organisation.",
                  tags: ["primary care", "health systems"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-06.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 7 · Hospital care — functions, structure, organisation, quality",
                  description:
                    "Hospital typology and financing, bed-use indicators, and approaches to measuring quality of care.",
                  tags: ["hospital care", "quality", "health systems"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-07.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 8 · Dispensary method. Occupational medicine",
                  description:
                    "Systematic follow-up of chronic patients, and the recognition and prevention of occupational disease.",
                  tags: ["prevention", "occupational health"],
                  date: "2025-11-17",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-08.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 9 · Expert evaluation of temporary incapacity for work",
                  description:
                    "Sick leave, the medical expert committees, and the documentation a treating physician is responsible for.",
                  tags: ["incapacity", "legislation"],
                  date: "2025-11-24",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-09.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 10 · Physician's liability. Social history of the patient",
                  description:
                    "Forms of professional liability and how to take a structured social history.",
                  tags: ["liability", "social history"],
                  date: "2025-12-01",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-10.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 12 · Maternal and child health. Family planning",
                  description:
                    "Maternal and infant mortality, antenatal care, and family planning services.",
                  tags: ["maternal health", "child health"],
                  date: "2025-12-15",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-12.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 13 · Health culture and health behaviour. Health education",
                  description:
                    "Models of health behaviour and the design of health-education interventions.",
                  tags: ["health promotion", "behaviour"],
                  date: "2026-01-12",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-13.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 14 · Public health planning, economy, and marketing",
                  description:
                    "Planning cycles, health financing, basic health economics, and social marketing of health services.",
                  tags: ["health economics", "planning"],
                  date: "2026-01-19",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2025-2026-classes/practical-class-14.pdf", kind: "pdf" }]
                }
              ],
              handouts: [
                {
                  title: "Class 11 · Colloquium — protocol and assessment guidelines",
                  description:
                    "How the colloquium is run, what is assessed, and how the marks are formed.",
                  tags: ["colloquium", "assessment"],
                  date: "2025-12-08",
                  version: "1.0",
                  files: [{ label: "Handout (PDF)", href: "2025-2026-classes/practical-class-11.pdf", kind: "pdf" }]
                },
                {
                  title: "Class 15 · Seminar review — social medicine with medical ethics",
                  description:
                    "End-of-course revision handout covering the full seminar programme.",
                  tags: ["revision", "exam"],
                  date: "2026-01-26",
                  version: "1.0",
                  files: [{ label: "Handout (PDF)", href: "2025-2026-classes/practical-class-15.pdf", kind: "pdf" }]
                }
              ]
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Practical classes for the English-language medical programme.",
              /* Empty years are skipped by the renderer, so this block stays
                 invisible until the first item below is filled in. Drop the PDF
                 in 2026-2027-classes/ and copy the template into `lectures`. */
              lectures: [
                // {
                //   title: "Class 1 · Social medicine — definition and scope",
                //   description: "What the class covers.",
                //   tags: ["introduction", "scope"],
                //   date: "2026-09-28",
                //   version: "1.0",
                //   files: [{ label: "Slides (PDF)", href: "2026-2027-classes/socmed-01-en.pdf", kind: "pdf" }]
                // }
              ],
              handouts: []
            }
          ]
        },
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Материали за практическите занятия по социална медицина.",
              lectures: [
                {
                  title: "Занятие 1 · Социалната медицина като наука",
                  description: "Предмет, методи и място на социалната медицина сред медицинските науки.",
                  tags: ["въведение"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-01.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 2 · Социологични методи",
                  description: "Анкетни проучвания, извадки, интервю и анализ на социологични данни в медицината.",
                  tags: ["методи", "анкети"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-02.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 3 · Медицинска демография",
                  description: "Раждаемост, смъртност, естествен прираст и средна продължителност на живота.",
                  tags: ["демография", "показатели"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-03.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 4 · Приложна епидемиология — I част",
                  description: "Измерване на заболяемост и болестност; описателни епидемиологични проучвания.",
                  tags: ["епидемиология"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-04.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 5 · Приложна епидемиология — II част",
                  description: "Аналитични дизайни, мерки за асоциация и причинно-следствена интерпретация.",
                  tags: ["епидемиология", "причинност"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-05.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 6 · Здравно законодателство. Първична медицинска помощ",
                  description: "Нормативна рамка на здравеопазването и организация на първичната извънболнична помощ.",
                  tags: ["законодателство", "първична помощ"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-06.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 7 · Болнична медицинска помощ",
                  description: "Видове лечебни заведения, показатели за използване на леглата и качество на болничната помощ.",
                  tags: ["болнична помощ", "качество"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-07.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 8 · Превантивна медицина. Диспансерен метод",
                  description: "Нива на профилактика и диспансерно наблюдение на хронично болни.",
                  tags: ["профилактика"],
                  date: "2025-11-17",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-08.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 9 · Експертиза на неработоспособността. Трудова медицина",
                  description: "Временна и трайна неработоспособност, ТЕЛК/НЕЛК и професионални болести.",
                  tags: ["експертиза", "трудова медицина"],
                  date: "2025-11-24",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-09.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 10 · Правна отговорност на лекаря",
                  description: "Видове юридическа отговорност и медико-правни казуси.",
                  tags: ["отговорност", "право"],
                  date: "2025-12-01",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-10.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 12 · Семейство и здраве",
                  description: "Семейството като социална детерминанта на здравето.",
                  tags: ["семейство", "детерминанти"],
                  date: "2025-12-15",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-12.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 13 · Здравно поведение, възпитание и просвета",
                  description: "Модели на здравно поведение и методи на здравна промоция.",
                  tags: ["здравна промоция", "поведение"],
                  date: "2026-01-12",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-13.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 14 · Здравен мениджмънт, маркетинг и икономика",
                  description: "Планиране, финансиране и маркетинг на здравните услуги.",
                  tags: ["мениджмънт", "икономика"],
                  date: "2026-01-19",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-14.pdf", kind: "pdf" }]
                },
                {
                  title: "Занятие 15 · Майчино и детско здравеопазване",
                  description: "Майчина и детска смъртност, антенатални грижи и семейно планиране.",
                  tags: ["майчино здраве", "детско здраве"],
                  date: "2026-01-26",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/social-medicine-bg/practical-class-15.pdf", kind: "pdf" }]
                }
              ],
              handouts: [
                {
                  title: "Социална анамнеза · Указания за снемане",
                  description: "Структуриран формуляр и указания за снемане на социална анамнеза.",
                  tags: ["социална анамнеза", "практикум"],
                  date: "2025-12-01",
                  version: "1.0",
                  files: [{ label: "Материал (PDF)", href: "slides/social-medicine-bg/social-anamnesis.pdf", kind: "pdf" }]
                },
                {
                  title: "Колоквиум · Въпроси и формат",
                  description: "Конспект, формат на колоквиума и критерии за оценяване.",
                  tags: ["колоквиум", "оценяване"],
                  date: "2025-12-08",
                  version: "1.0",
                  files: [{ label: "Материал (PDF)", href: "slides/social-medicine-bg/colloquium.pdf", kind: "pdf" }]
                }
              ]
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Материали за практическите занятия по социална медицина.",
              /* Empty years are skipped by the renderer, so this block stays
                 invisible until the first item below is filled in. Put new
                 files in 2026-2027-classes/ rather than overwriting last
                 year's PDFs in slides/social-medicine-bg/. */
              lectures: [
                // {
                //   title: "Занятие 1 · ...",
                //   description: "...",
                //   tags: ["въведение"],
                //   date: "2026-09-28",
                //   version: "1.0",
                //   files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/socmed-01-bg.pdf", kind: "pdf" }]
                // }
              ],
              handouts: []
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "medical-ethics",
      title: "Medical ethics",
      blurb:
        "Principles, case discussions and seminar tests taught alongside social medicine.",
      languages: [
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Practical class handouts and case discussions in medical ethics.",
              lectures: [
                {
                  title: "Practical 1 · Ethics — definition and principles",
                  description: "The four principles, their conflicts, and how they are applied at the bedside.",
                  tags: ["principles", "introduction"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/01-principles.pdf", kind: "pdf" }]
                },
                {
                  title: "Practical 2 · Informed consent",
                  description: "Capacity, disclosure, voluntariness, and consent in vulnerable populations.",
                  tags: ["consent", "autonomy"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/02-informed-consent.pdf", kind: "pdf" }]
                },
                {
                  title: "Practical 3 · Confidentiality",
                  description: "Medical secrecy, its legal limits, and disclosure in the public interest.",
                  tags: ["confidentiality", "privacy"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/03-confidentiality.pdf", kind: "pdf" }]
                },
                {
                  title: "Practical 4 · Patient–physician relationship",
                  description: "Models of the therapeutic relationship, paternalism, and shared decision-making.",
                  tags: ["relationship", "communication"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/04-physician-patient.pdf", kind: "pdf" }]
                },
                {
                  title: "Practical 5 · End-of-life issues. Euthanasia and assisted suicide",
                  description: "Withdrawal of treatment, palliative sedation, and the euthanasia debate.",
                  tags: ["end of life", "euthanasia"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/05-end-of-life.pdf", kind: "pdf" }]
                },
                {
                  title: "Practicals 6–7 · Organ transplantation. Reproductive ethics",
                  description: "Donation and allocation of organs; assisted reproduction and its ethical limits.",
                  tags: ["transplantation", "reproduction"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/06-transplantation-reproduction.pdf", kind: "pdf" }]
                },
                {
                  title: "Lecture · Ethical aspects of human reproduction",
                  description: "Extended lecture on reproductive technologies, surrogacy, and prenatal decisions.",
                  tags: ["reproduction", "lecture"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/ethics-en/07-reproduction.pdf", kind: "pdf" }]
                }
              ],
              handouts: [
                {
                  title: "Cases 2 · Informed consent",
                  description: "Case set for the informed-consent seminar.",
                  tags: ["cases", "consent"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Cases (PDF)", href: "slides/ethics-en/02-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Cases 3 · Confidentiality",
                  description: "Case set on medical secrecy and its limits.",
                  tags: ["cases", "confidentiality"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Cases (PDF)", href: "slides/ethics-en/03-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Cases 4 · Patient–physician relationship",
                  description: "Case set on communication, truth-telling, and shared decisions.",
                  tags: ["cases", "relationship"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Cases (PDF)", href: "slides/ethics-en/04-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Cases 5 · End-of-life issues",
                  description: "Case set on withdrawal of treatment and end-of-life decisions.",
                  tags: ["cases", "end of life"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Cases (PDF)", href: "slides/ethics-en/05-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Cases 6–7 · Transplantation and reproduction",
                  description: "Case set on organ donation, allocation, and reproductive ethics.",
                  tags: ["cases", "transplantation", "reproduction"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Cases (PDF)", href: "slides/ethics-en/06-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Seminar test · Sample test",
                  description: "Sample seminar test with the format used in assessment.",
                  tags: ["assessment", "sample test"],
                  date: "2025-11-17",
                  version: "1.0",
                  files: [{ label: "Test (PDF)", href: "slides/ethics-en/07-seminar-test.pdf", kind: "pdf" }]
                }
              ]
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Practical class handouts and case discussions in medical ethics.",
              lectures: [
                {
                  title: "Class 1 · Introduction to medical ethics",
                  description: "Morality, ethics, law and medical deontology; consequentialism, deontology, virtue ethics and the ethics of care through one case; the four principles with specification and balancing, theories of justice and the critiques of principlism; from the Hippocratic Oath through Nuremberg, Geneva, Helsinki and Lisbon to the Oviedo Convention; the Bulgarian framework — Constitution, Health Act patient rights, the Bulgarian Medical Association and its sanctions, the Code of Professional Ethics and the four kinds of liability; an eight-step method, the four-box method and three cases.",
                  tags: ["ethics", "principles", "ethical theories", "health law", "case analysis"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-01-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-introduction-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-introduction-en.html" }
                  ]
                },
                {
                  title: "Class 2 · Informed consent",
                  description: "Consent as a process — five elements and four ethical foundations; what the treating physician must explain (Health Act, Art. 88), the written form and the right not to know; legal capacity and decision-making capacity; who consents under Art. 87 and what minors from 16 may decide alone (Ordinance No. 8/2018); informed refusal, Art. 89(2) versus Art. 90(4), transfusion, treatment against the will and previously expressed wishes; documentation — with twelve cases.",
                  tags: ["ethics", "informed consent", "health law"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-02-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-informed-consent-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-informed-consent-en.html" }
                  ]
                },
                {
                  title: "Class 3 · Medical confidentiality",
                  description: "Concept and ethical foundations, the Code of Professional Ethics and the Health Act (health information, the eight grounds for disclosure, relatives and heirs), danger to others and duties to report, minors and genetic results, GDPR breach notification, ECtHR case law under Article 8, and the four kinds of liability — with ten cases.",
                  tags: ["ethics", "medical confidentiality", "health law", "ECtHR", "legal liability"],
                  date: "2026-11-12",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-03-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-confidentiality-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-confidentiality-en.html" }
                  ]
                },
                {
                  title: "Class 4 · Chronic illness, the physician–patient relationship and legal liability",
                  description: "The chronically ill patient and coping, the international models of the physician–patient relationship (Szasz–Hollender, Veatch, Emanuel & Emanuel), shared decision-making, truth-telling and boundaries, collegiality under the Code of Professional Ethics, the four kinds of liability and ECtHR case law on medical negligence — with seven cases.",
                  tags: ["ethics", "chronic illness", "physician–patient relationship", "collegiality", "legal liability", "ECtHR"],
                  date: "2026-11-23",
                  version: "2.1",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-04-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-chronic-relationship-liability-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-chronic-relationship-liability-en.html" }
                  ]
                },
                {
                  title: "Class 5 · The terminally ill patient, palliative care, euthanasia and assisted suicide",
                  description: "The dying patient and truth-telling, palliative care (WHO and IAHPC definitions, Health Act Arts 95–96, the missing ordinance), pain control and double effect, withholding and withdrawing treatment, resuscitation decisions and advance directives, palliative sedation, euthanasia and assisted suicide in Bulgarian law, the legal position in Europe and worldwide in November 2026, ECtHR case law from Pretty to Karsai, the arguments and the slippery-slope data — with ten cases.",
                  tags: ["ethics", "end of life", "palliative care", "palliative sedation", "euthanasia", "assisted suicide", "ECtHR"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-05-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-end-of-life-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-end-of-life-en.html" }
                  ]
                },
                {
                  title: "Class 6 · Transplantation and research involving humans and animals",
                  description: "transplantation history and types; brain death and its determination under Ordinance No. 14; consent systems and the Bulgarian objection route; the living donor, children and paired donation; fair allocation by the IAMN algorithm; organ trafficking (Istanbul, WHO, Council of Europe) and xenotransplantation, with notes for dentistry; the history and principles of research ethics, informed consent, vulnerability, placebo (Helsinki 2024), ethics committees under the Health Act and the Medicinal Products Act, Regulation 536/2014 and Good Clinical Practice, research integrity and the three Rs for research with animals. Ten cases with key points.",
                  tags: ["ethics", "transplantation", "organ donation", "research ethics", "clinical trials"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-06-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-transplantation-research-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-transplantation-research-en.html" }
                  ]
                },
                {
                  title: "Class 7 · Ethical and legal aspects of human reproduction",
                  description: "Reproductive autonomy; contraception and minors; abortion and conscientious objection; sterilisation; assisted reproduction, donors and embryos; prenatal screening and diagnosis, PGT, CRISPR and mitochondrial donation — 73 pages, 10 cases with key points; Bulgarian and comparative law; 90 minutes.",
                  tags: ["ethics", "reproduction", "abortion", "sterilisation", "assisted reproduction", "surrogacy"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-07-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-reproduction-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-reproduction-en.html" }
                  ]
                }
              ],
              handouts: []
            }
          ]
        },
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Материали за упражнения и казуси по медицинска етика.",
              lectures: [
                {
                  title: "Лекция · Въведение в медицинската етика",
                  description: "Основни принципи, история и предмет на медицинската етика.",
                  tags: ["въведение", "лекция"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/01-intro.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 1 · Информирано съгласие. Медицинска тайна",
                  description: "Дееспособност, информиране, доброволност и граници на медицинската тайна.",
                  tags: ["съгласие", "тайна"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/01-principles.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 2 · Взаимоотношения лекар–пациент",
                  description: "Модели на терапевтичното взаимоотношение и споделено вземане на решения.",
                  tags: ["комуникация"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/02-patient-physician.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнения 3–4 · Хронично болни и терминални пациенти",
                  description: "Грижа за хронично болни, палиативни грижи и решения в края на живота.",
                  tags: ["край на живота", "палиативни грижи"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/03-chronic-disease.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнения 5–6 · Трансплантация. Експериментална медицина",
                  description: "Донорство и разпределение на органи; етика на медицинския експеримент.",
                  tags: ["трансплантация", "изследвания"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/05-transplantation.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 7 · Репродуктивна етика",
                  description: "Асистирана репродукция, сурогатство и пренатални решения.",
                  tags: ["репродукция"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/ethics-bg/06-reproduction.pdf", kind: "pdf" }]
                }
              ],
              handouts: [
                {
                  title: "Казуси 1 · Информирано съгласие",
                  description: "Казуси за упражнението по информирано съгласие.",
                  tags: ["казуси", "съгласие"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Казуси (PDF)", href: "slides/ethics-bg/01-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Казуси 2 · Взаимоотношения лекар–пациент",
                  description: "Казуси за комуникацията и доверието в лекарската практика.",
                  tags: ["казуси", "комуникация"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Казуси (PDF)", href: "slides/ethics-bg/02-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Казуси 3–4 · Клинични казуси",
                  description: "Казуси при хронично болни и терминални пациенти.",
                  tags: ["казуси", "край на живота"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Казуси (PDF)", href: "slides/ethics-bg/03-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Казуси 5–6 · Трансплантация и експериментална медицина",
                  description: "Казуси по донорство, разпределение на органи и клинични изпитвания.",
                  tags: ["казуси", "трансплантация"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Казуси (PDF)", href: "slides/ethics-bg/05-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Материал · Наука и етика — експериментална медицина",
                  description: "Допълнителен материал за етичната регулация на медицинските изследвания.",
                  tags: ["изследвания", "материал"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Материал (PDF)", href: "slides/ethics-bg/06-science-ethics.pdf", kind: "pdf" }]
                },
                {
                  title: "Казуси · Експериментална медицина",
                  description: "Казуси по етика на медицинския експеримент.",
                  tags: ["казуси", "изследвания"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Казуси (PDF)", href: "slides/ethics-bg/06-cases.pdf", kind: "pdf" }]
                },
                {
                  title: "Пробен тест · СММЕ — I част (медицинска етика)",
                  description: "Примерен вариант на теста по медицинска етика.",
                  tags: ["тест", "оценяване"],
                  date: "2025-11-17",
                  version: "1.0",
                  files: [{ label: "Тест (PDF)", href: "slides/ethics-bg/07-seminar-test.pdf", kind: "pdf" }]
                }
              ]
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Материали за упражнения и казуси по медицинска етика.",
              lectures: [
                {
                  title: "Упражнение 1 · Въведение в медицинската етика",
                  description: "Морал, етика, право и медицинска деонтология; консеквенциализъм, деонтология, етика на добродетелите и етика на грижата през един казус; четирите принципа с конкретизиране и претегляне, теории за справедливостта и критики към принципализма; от Хипократовата клетва през Нюрнберг, Женева, Хелзинки и Лисабон до Конвенцията от Овиедо; българската рамка — Конституция, права на пациента по Закона за здравето, БЛС и наказанията по ЗСОЛЛДМ, Кодекс за професионална етика и четирите вида отговорност; метод в осем стъпки, метод на четирите полета и три казуса.",
                  tags: ["етика", "принципи", "етични теории", "здравно законодателство", "казуси"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-01-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-introduction-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-introduction-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 2 · Информирано съгласие",
                  description: "Съгласието като процес — пет елемента и четири етични основания; какво разяснява лекуващият лекар (Закон за здравето, чл. 88), писмена форма и право да не знаеш; дееспособност и способност за вземане на решение; кой дава съгласие по чл. 87 и какво решават сами непълнолетните от 16 години (Наредба № 8/2018); информиран отказ, чл. 89, ал. 2 срещу чл. 90, ал. 4, кръвопреливане, лечение против волята и предварително изразени желания; документиране — с дванадесет казуса.",
                  tags: ["етика", "информирано съгласие", "здравно законодателство"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-02-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-informed-consent-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-informed-consent-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 3 · Медицинска тайна",
                  description: "Медицинска тайна: етични основания, българско право, ХИВ, генетична информация, ЕСПЧ, дигитална поверителност и четирите вида отговорност — 52 страници, 10 казуса с ключови моменти; 90 минути.",
                  tags: ["етика", "медицинска тайна", "здравно законодателство", "правна отговорност"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-03-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-confidentiality-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-confidentiality-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 4 · Хронично болният пациент, взаимоотношения и правна отговорност",
                  description: "Хронично болният пациент и механизмите на справяне, патерналистичен, автономен, бизнес модел и договорен модел на взаимоотношението, споделено вземане на решения, истината и професионалните граници, колегиалност и работа в екип по Кодекса за професионална етика, дисциплинарна, административна (включително съсловна), наказателна и гражданска отговорност на лекаря и практиката на ЕСПЧ за медицинската небрежност — със седем казуса.",
                  tags: ["етика", "хронично заболяване", "лекар – пациент", "колегиалност", "правна отговорност", "ЕСПЧ"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-04-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-chronic-relationship-liability-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-chronic-relationship-liability-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 5 · Терминално болният пациент, палиативни грижи, евтаназия и асистирано самоубийство",
                  description: "Умиращият пациент и истината, палиативни грижи (определения на СЗО и IAHPC, чл. 95–96 от Закона за здравето, неиздадената наредба), обезболяване и двоен ефект, незапочване и прекратяване на лечение, решения за реанимация и предварителни указания, палиативна седация, евтаназия и асистирано самоубийство в българското право, правното положение в Европа и света към ноември 2026 г., практика на ЕСПЧ от Pretty до Karsai, аргументите и данните за „хлъзгавия склон“ — с десет казуса.",
                  tags: ["етика", "край на живота", "палиативни грижи", "палиативна седация", "евтаназия", "асистирано самоубийство", "ЕСПЧ"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-05-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-end-of-life-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-end-of-life-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 6 · Трансплантация и изследвания с хора и животни",
                  description: "история и видове трансплантация; мозъчна смърт и установяването ѝ по Наредба № 14; модели на съгласие и редът за изразяване на несъгласие в България; живият донор, децата и кръстосаното донорство; справедливо разпределение по алгоритъма на ИАМН; трафик на органи (Истанбул, СЗО, Съвет на Европа) и ксенотрансплантация, с бележки за денталната медицина; история и принципи на етиката на изследванията, информирано съгласие, уязвимост, плацебо (Хелзинки 2024), комисии по етика по Закона за здравето и ЗЛПХМ, Регламент 536/2014 и Добра клинична практика, научна почтеност и трите R при изследванията с животни. Десет казуса с ключови моменти.",
                  tags: ["етика", "трансплантация", "донорство", "етика на изследванията", "клинични изпитвания"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-06-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-transplantation-research-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-transplantation-research-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 7 · Етични и правни аспекти на човешката репродукция",
                  description: "Репродуктивна автономност; контрацепция и непълнолетни; аборт и възражение по съвест; стерилизация; асистирана репродукция, донорство и ембриони; пренатален скрининг и диагноза, ПГТ, CRISPR и митохондриално даряване — 73 страници, 10 казуса с ключови моменти; българско и сравнително право; 90 минути.",
                  tags: ["етика", "репродукция", "аборт", "стерилизация", "асистирана репродукция", "заместващо майчинство"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-07-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-reproduction-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-reproduction-bg.html" }
                  ]
                }
              ],
              handouts: []
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "biostatistics",
      title: "Biostatistics",
      blurb:
        "Medical statistics practicals: descriptive measures, hypothesis testing, association, and regression.",
      languages: [
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Упражнения, формули и домашни работи по медицинска статистика.",
              lectures: [
                {
                  title: "Упражнение 1 · Основна терминология. Стандартизация",
                  description: "Видове променливи, честотни разпределения и пряка стандартизация.",
                  tags: ["терминология", "стандартизация"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/statistics-bg/01-terminology-standardization.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 2 · Дескриптивна и инферентна статистика",
                  description: "Мерки за централна тенденция и разсейване; доверителни интервали.",
                  tags: ["дескриптивна статистика", "доверителни интервали"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/statistics-bg/02-descriptive.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 3 · Тест на хипотези. T-тест",
                  description: "Нулева и алтернативна хипотеза, ниво на значимост, приложения на t-теста.",
                  tags: ["хипотези", "t-тест"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/statistics-bg/03-t-test.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнения 4–5 · Изследване на връзки. Корелация. Асоциация",
                  description: "Корелационен анализ, хи-квадрат и мерки за асоциация.",
                  tags: ["корелация", "асоциация"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/statistics-bg/04-05-association-correlation.pdf", kind: "pdf" }]
                },
                {
                  title: "Упражнение 6 · Регресионен анализ. Линейна регресия",
                  description: "Прост линеен регресионен модел, интерпретация на коефициентите и допускания.",
                  tags: ["регресия"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/statistics-bg/06-regression.pdf", kind: "pdf" }]
                }
              ],
              handouts: [
                {
                  title: "Материал · Правило на трите сигми",
                  description: "Кратък материал за нормалното разпределение и правилото на трите сигми.",
                  tags: ["нормално разпределение", "материал"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Материал (PDF)", href: "slides/statistics-bg/05-rule-of-3-sigma.pdf", kind: "pdf" }]
                },
                {
                  title: "Формули · Основни формули по медицинска статистика",
                  description: "Справочник с формулите, използвани в упражненията и на колоквиума.",
                  tags: ["формули", "справочник"],
                  date: "2025-09-29",
                  version: "2025",
                  files: [{ label: "Формули (PDF)", href: "slides/statistics-bg/formulas-2025.pdf", kind: "pdf" }]
                },
                {
                  title: "Сборник · Упражнения по статистика",
                  description: "Пълен комплект задачи към всички упражнения.",
                  tags: ["сборник", "задачи"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Сборник (PDF)", href: "slides/statistics-bg/exercises-workbook.pdf", kind: "pdf" }]
                },
                {
                  title: "Колоквиум · Решен примерен вариант",
                  description: "Примерен вариант на колоквиума с подробни решения.",
                  tags: ["колоквиум", "решения"],
                  date: "2025-11-24",
                  version: "1.0",
                  files: [{ label: "Вариант (PDF)", href: "slides/statistics-bg/colloquium-solved.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 1 · Стандартизация",
                  description: "Домашна работа по пряка стандартизация на показатели.",
                  tags: ["домашна работа", "стандартизация"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "slides/statistics-bg/homework-01.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 2 · Дескриптивна статистика",
                  description: "Домашна работа с изчисляване на описателни характеристики.",
                  tags: ["домашна работа", "дескриптивна статистика"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "slides/statistics-bg/homework-02.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 3 · Тест на хипотези",
                  description: "Домашна работа по тестване на хипотези.",
                  tags: ["домашна работа", "хипотези"],
                  date: "2025-10-13",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "slides/statistics-bg/homework-03.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 4–5 · Корелация и асоциация",
                  description: "Домашна работа по корелационен анализ и мерки за асоциация.",
                  tags: ["домашна работа", "корелация"],
                  date: "2025-10-27",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "slides/statistics-bg/homework-04-05.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 6 · Регресионен анализ",
                  description: "Домашна работа по линейна регресия.",
                  tags: ["домашна работа", "регресия"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "slides/statistics-bg/homework-06.pdf", kind: "pdf" }]
                },
                {
                  title: "Решения · Решения на домашните работи",
                  description: "Подробни решения на всички домашни работи.",
                  tags: ["решения", "домашна работа"],
                  date: "2025-11-24",
                  version: "1.0",
                  files: [{ label: "Решения (PDF)", href: "slides/statistics-bg/homework-solutions.pdf", kind: "pdf" }]
                }
              ]
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Упражнения, формули и домашни работи по медицинска статистика.",
              /* Empty years are skipped by the renderer, so this block stays
                 invisible until the first item below is filled in. Every
                 2026/2027 PDF lives in the one folder: 2026-2027-classes/. */
              lectures: [
                {
                  title: "Упражнение 1 · Основни понятия. Пряка стандартизация",
                  description: "Защо лекарят се нуждае от статистика; статистическа съвкупност, единица на наблюдение и признаци, генерална и извадкова съвкупност; абсолютни и относителни величини — екстензивни, интензивни, съотношение и нагледност, смъртност и леталитет, капанът „структурата не е честота“; смесващ фактор и пряк метод на стандартизация в четири стъпки с решена задача (ваксинирани и неваксинирани болни, два стандарта) и задача в час.",
                  tags: ["относителни величини", "екстензивни показатели", "интензивни показатели", "стандартизация"],
                  date: "2026-11-01",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/stat-01-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-statistics-standardization-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-statistics-standardization-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 2 · Дескриптивна статистика. Доверителен интервал",
                  description: "Признаци и скали за измерване; средна аритметична, медиана и мода при негрупирани и групирани данни (интервален ред, цената на групирането); размах, стандартно отклонение, правило на трите сигми, интерквартилен размах и боксплот с правилото на Тюки; стандартно отклонение срещу стандартна грешка; 95 % доверителен интервал за средна (t с n − 1 степени на свобода) и за относителен дял, тълкуване и ширина на интервала; решени примери от упражнението на проф. Искров, задача в час и текуща проверка по стандартизация.",
                  tags: ["дескриптивна статистика", "стандартно отклонение", "стандартна грешка", "доверителен интервал"],
                  date: "2026-11-08",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/stat-02-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-statistics-descriptive-ci-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-statistics-descriptive-ci-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 3 · Доверителен интервал за относителен дял. Сравнение на две извадки",
                  description: "Стандартна грешка и 95 % и 99 % доверителен интервал за относителен дял (решен пример от примерния тест), условия за нормалното приближение и интервал на Уилсън при малки извадки; проценти и процентни пунктове; необходим брой наблюдения за желана точност; доверителен интервал за разликата между две средни и между два дяла, припокриване на интервалите и защо решава интервалът на разликата; решени примери от учебника, задача в час и текуща проверка по дескриптивна статистика и доверителен интервал за средна.",
                  tags: ["доверителен интервал", "относителен дял", "необходим брой", "сравнение на две извадки"],
                  date: "2026-11-13",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/stat-03-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-statistics-ci-proportion-comparison-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-statistics-ci-proportion-comparison-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 4 · Проверка на хипотези: t-тест и Z-тест",
                  description: "Нулева и алтернативна хипотеза за популационни параметри, пет стъпки на теста, критична стойност и p-стойност (заграждане от t-таблицата), правило за p-стойността и правилна формулировка на извода, грешки от I и II род; Z-тест за един и за два относителни дяла (обединен дял) и връзката му с интервала на разликата; Z-тест за средна при известно σ, t-тест за една извадка, за две независими (Уелч и равни дисперсии) и за две свързани извадки; решени примери от учебника, задачи в час и текуща проверка по доверителен интервал за дял.",
                  tags: ["проверка на хипотези", "p-стойност", "t-тест", "Z-тест"],
                  date: "2026-11-20",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/stat-04-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-statistics-t-z-tests-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-statistics-t-z-tests-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 5 · χ²-тест за независимост. Правило на трите сигми",
                  description: "Кръстосани таблици, нулева и алтернативна хипотеза за независимост, наблюдавани и очаквани честоти, χ² и степени на свобода, p-стойност от таблицата в листа с формули; таблици 2×2 (връзка със Z-теста и с интервала на разликата) и r×c с приноси на клетките; условия, малки очаквани честоти и точен тест на Fisher, обединяване на категории; сила на връзката (φ, V на Cramer), значимост и сила, формулировка без причинни твърдения; правило на трите сигми с логическите оператори „и“/„или“ и референтни граници; решени примери, задачи в час и текуща проверка по t-тест и Z-тест.",
                  tags: ["χ²-тест", "точен тест на Fisher", "V на Cramer", "правило на трите сигми"],
                  date: "2026-11-27",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/stat-05-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-statistics-chi-square-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-statistics-chi-square-bg.html" }
                  ]
                },
                {
                  "title": "Упражнение 6 · Корелация и проста линейна регресия",
                  "description": "Диаграма на разсейването, ковариация, Pearson r в пет стъпки и t-проверка; екологична корелация между области, екологична грешка, смущаващи фактори и критериите на Bradford Hill, значимост срещу сила при малко n; Spearman със средни рангове при равенства; корелация и причинност, Anscombe; метод на най-малките квадрати, a и b, прогноза, остатъци, допускания и R²; медицински и дентален пример и задължителната дентална тема за регресионния модел; текуща проверка по χ² и правилото на трите сигми.",
                  "tags": [
                    "корелация",
                    "Pearson",
                    "Spearman",
                    "регресия"
                  ],
                  "date": "2026-11-29",
                  "version": "1.1",
                  "files": [
                    {
                      "label": "Слайдове (PDF)",
                      "href": "2026-2027-classes/stat-06-bg.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-минутна подготовка",
                      "href": "15-minute-learning/medical-statistics-correlation-regression-bg.html"
                    },
                    {
                      "label": "Задачи за студенти",
                      "href": "learning-tasks/medical-statistics-correlation-regression-bg.html"
                    }
                  ]
                }
              ],
              handouts: [
                {
                  title: "Домашна 1 · Пряка стандартизация",
                  description: "Две задачи: възрастова структура и стандартизирана смъртност в две общини; стандартизиран леталитет в две болници с два различни стандарта.",
                  tags: ["домашна работа", "стандартизация"],
                  date: "2026-11-01",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "2026-2027-classes/stat-01-bg-homework.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 2 · Дескриптивна статистика и доверителен интервал",
                  description: "Две задачи: средна, стандартно отклонение и 95 % доверителен интервал от интервален ред (дни до възстановяване), сравнение на X̄ ± 2S с доверителния интервал; 95 % и 99 % доверителен интервал за ваксинационен обхват и сравнение с целевите 95 %.",
                  tags: ["домашна работа", "доверителен интервал"],
                  date: "2026-11-08",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "2026-2027-classes/stat-02-bg-homework.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 3 · Доверителен интервал за дял. Сравнение на две извадки",
                  description: "Три задачи: 95 % доверителен интервал за дела на учениците с наднормено тегло и необходим брой наблюдения за точност ±3 и ±2 процентни пункта; систолно налягане в две програми — интервали на групите, припокриване и интервал на разликата между средните; тютюнопушене в първи и шести курс — интервал на разликата между два дяла.",
                  tags: ["домашна работа", "доверителен интервал", "сравнение на две извадки"],
                  date: "2026-11-13",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "2026-2027-classes/stat-03-bg-homework.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 4 · t-тест и Z-тест",
                  description: "Четири задачи: Z-тест и интервал на разликата за едногодишна преживяемост в две терапевтични групи; Z-тест за един дял спрямо 50 %; t-тест за две независими извадки (индекс на телесната маса); t-тест за две свързани извадки (кръвна захар преди и след програма).",
                  tags: ["домашна работа", "t-тест", "Z-тест"],
                  date: "2026-11-20",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "2026-2027-classes/stat-04-bg-homework.pdf", kind: "pdf" }]
                },
                {
                  title: "Домашна 5 · χ²-тест и правило на трите сигми",
                  description: "Четири задачи: кърмене и остър отит (χ² за 2×2, φ, интервал на разликата и връзка със Z-теста); образование и тютюнопушене (χ² за 3×3, приноси на клетките, V на Cramer); малки очаквани честоти — точен тест на Fisher и обединяване на категории; правило на трите сигми за хемоглобина и кога правилото не се прилага.",
                  tags: ["домашна работа", "χ²-тест", "правило на трите сигми"],
                  date: "2026-11-27",
                  version: "1.0",
                  files: [{ label: "Задание (PDF)", href: "2026-2027-classes/stat-05-bg-homework.pdf", kind: "pdf" }]
                },
                {
                  "title": "Домашна 6 · Корелация и регресия",
                  "description": "Четири задачи: възраст и налягане (Pearson, t, регресия и остатък); Spearman с равни рангове; дентален регресионен модел и екстраполация; нелинейна връзка, допускания и прогнозни интервали.",
                  "tags": [
                    "домашна работа",
                    "корелация",
                    "регресия"
                  ],
                  "date": "2026-11-29",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Задание (PDF)",
                      "href": "2026-2027-classes/stat-06-bg-homework.pdf",
                      "kind": "pdf"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "English-language practicals accompanying the medical statistics course.",
              lectures: [
                {
                  title: "Practical · The chi-square test of independence and Cramér's V",
                  description: "Contingency tables, the chi-square statistic, and effect size for categorical association.",
                  tags: ["chi-square", "association"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/statistics-bg/chi-square-cramers-v.pdf", kind: "pdf" }]
                },
                {
                  title: "Practicals 6–7 · Correlation and regression analysis",
                  description: "Pearson and Spearman correlation, simple linear regression, and model interpretation.",
                  tags: ["correlation", "regression"],
                  date: "2025-11-10",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/statistics-bg/correlation-regression.pdf", kind: "pdf" }]
                }
              ],
              handouts: []
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "English-language practicals accompanying the medical statistics course.",
              /* Empty years are skipped by the renderer, so this block stays
                 invisible until the first item below is filled in. Every
                 2026/2027 PDF lives in the one folder: 2026-2027-classes/. */
              lectures: [
                // {
                //   title: "Practical 1 · ...",
                //   description: "...",
                //   tags: ["statistics"],
                //   date: "2026-09-28",
                //   version: "1.0",
                //   files: [{ label: "Slides (PDF)", href: "2026-2027-classes/stat-01-en.pdf", kind: "pdf" }]
                // }
              ],
              handouts: []
            }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------
       Dental public health — 2026/2027.

       Live since Class 1. The course is taught in English, so there is one
       English block and no bg counterpart: slides, reading and tasks are all
       English. Source decks live in MEGA/TEACHING/PRESENTATIONS_DPH as
       NN-en-*.typ.
       ---------------------------------------------------------------- */
    {
      id: "dental-public-health",
      title: "Dental public health",
      blurb:
        "Practical classes for dental medicine students: oral health determinants, prevention, and the organisation of dental care.",
      languages: [
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Practical classes for the English-language dental medicine programme.",
              lectures: [
                {
                  title: "Class 1 · Introduction to dental public health",
                  description:
                    "Definition, aim and tasks of dental public health; determinants and the common risk factor approach; oral health indicators; and how the work of a clinician differs from that of a dental public health specialist.",
                  tags: ["oral health", "prevention", "indicators"],
                  date: "2026-09-13",
                  version: "1.1",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-01-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-public-health-introduction.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-public-health-introduction.html" }
                  ]
                },
                {
                  title: "Class 2 · Informed consent",
                  description: "Shared with medical ethics: consent as a process — five elements and four ethical foundations; what the treating physician must explain (Health Act, Art. 88), the written form and the right not to know; legal capacity and decision-making capacity; who consents under Art. 87 and what minors from 16 may decide alone (Ordinance No. 8/2018); informed refusal, Art. 89(2) versus Art. 90(4), transfusion, treatment against the will and previously expressed wishes; documentation — with twelve cases.",
                  tags: ["ethics", "informed consent", "health law"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-02-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-informed-consent-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-informed-consent-en.html" }
                  ]
                },
                {
                  title: "Class 3 · Medical confidentiality",
                  description: "Shared with medical ethics: the Code of Professional Ethics and the Health Act (health information, the eight grounds for disclosure, relatives and heirs), danger to others and duties to report, GDPR breach notification, ECtHR case law under Article 8, and the four kinds of liability — with ten cases.",
                  tags: ["ethics", "medical confidentiality", "health law", "ECtHR", "legal liability"],
                  date: "2026-11-12",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-03-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-confidentiality-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-confidentiality-en.html" }
                  ]
                },
                {
                  title: "Class 4 · Chronic illness, the physician–patient relationship and legal liability",
                  description: "Shared with medical ethics: the chronically ill patient, the international models of the physician–patient relationship (Szasz–Hollender, Veatch, Emanuel & Emanuel), shared decision-making, truth-telling and boundaries, collegiality, the four kinds of liability and ECtHR case law on medical negligence — with seven cases.",
                  tags: ["ethics", "chronic illness", "physician–patient relationship", "collegiality", "legal liability", "ECtHR"],
                  date: "2026-11-23",
                  version: "2.1",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-04-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-chronic-relationship-liability-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-chronic-relationship-liability-en.html" }
                  ]
                },
                {
                  title: "Class 5 · The terminally ill patient, palliative care, euthanasia and assisted suicide",
                  description: "Shared with medical ethics: the dying patient and truth-telling, palliative care and the Bulgarian legal framework, pain control and double effect, withholding and withdrawing treatment, resuscitation decisions and advance directives, palliative sedation, euthanasia and assisted suicide in Bulgarian and comparative law (November 2026), ECtHR case law and the slippery-slope data — with ten cases.",
                  tags: ["ethics", "end of life", "palliative care", "palliative sedation", "euthanasia", "assisted suicide", "ECtHR"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-05-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-end-of-life-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-end-of-life-en.html" }
                  ]
                },
                {
                  title: "Class 6 · Transplantation and research involving humans and animals",
                  description: "Shared with medical ethics: transplantation history and types; brain death and its determination under Ordinance No. 14; consent systems and the Bulgarian objection route; the living donor, children and paired donation; fair allocation by the IAMN algorithm; organ trafficking (Istanbul, WHO, Council of Europe) and xenotransplantation, with notes for dentistry; the history and principles of research ethics, informed consent, vulnerability, placebo (Helsinki 2024), ethics committees under the Health Act and the Medicinal Products Act, Regulation 536/2014 and Good Clinical Practice, research integrity and the three Rs for research with animals. Ten cases with key points.",
                  tags: ["ethics", "transplantation", "organ donation", "research ethics", "clinical trials"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-06-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-transplantation-research-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-transplantation-research-en.html" }
                  ]
                },
                {
                  title: "Class 7 · Ethical and legal aspects of human reproduction",
                  description: "Reproductive autonomy; contraception and minors; abortion and conscientious objection; sterilisation; assisted reproduction, donors and embryos; prenatal screening and diagnosis, PGT, CRISPR and mitochondrial donation — 73 pages, 10 cases with key points; Bulgarian and comparative law; 90 minutes.",
                  tags: ["ethics", "reproduction", "abortion", "sterilisation", "assisted reproduction", "surrogacy"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/ethics-07-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/medical-ethics-reproduction-en.html" },
                    { label: "Student tasks", href: "learning-tasks/medical-ethics-reproduction-en.html" }
                  ]
                },
                {
                  title: "Class 8 · Epidemiology basics",
                  description: "The first class of the epidemiology part, starting from zero: definition and uses of epidemiology, the clinical versus the population question, a short history including the fluoride story (McKay, Dean, Grand Rapids), describing a problem by person, place and time, the epidemiological triad and Keyes' triad, the natural history of caries and levels of prevention, the iceberg of morbidity, case definitions and choosing the denominator (children versus teeth), and the measures of frequency with worked examples — proportion, rate and ratio, point and period prevalence, cumulative incidence, incidence rate with person-time, P ≈ IR × D, mortality, proportionate mortality and case-fatality, crude rates and weighted direct age standardisation — and the main data sources in Bulgaria, including why practice visits are not population prevalence. Study designs follow in class 10.",
                  tags: ["epidemiology", "measures of frequency", "prevalence", "incidence", "standardisation"],
                  date: "2026-11-03",
                  version: "1.1",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-08-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-public-health-epidemiology-basics-en.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-public-health-epidemiology-basics-en.html" }
                  ]
                },
                {
                  title: "Class 9 · Epidemiology of dental diseases",
                  description: "Oral health indices with worked calculations — DMFT/DMFS/dmft, teeth versus surfaces, the D/F/M counting rules of the WHO (temporary fillings, missing and excluded teeth, mixed dentition) with a worked DMFT 4 vs DMFS 12 example, the Significant Caries Index and Care Index, ICDAS and the D1/D3 thresholds, CPITN and the modified CPI, PI, GI, OHI-S, Dean's index and the Community Fluorosis Index; examiner calibration; the WHO Oral Health Surveys methodology (index ages, pathfinder sample) and goals up to the Global Oral Health Action Plan 2023–2030; the global burden and Bulgaria's position; sugars, fluoride, tobacco, HPV, the common risk factor approach and the social gradient (Dunedin cohort).",
                  tags: ["epidemiology", "oral health indices", "DMFT", "WHO surveys", "risk factors"],
                  date: "2026-11-03",
                  version: "1.1",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-09-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-public-health-dental-epidemiology-en.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-public-health-dental-epidemiology-en.html" }
                  ]
                },
                {
                  title: "Class 10 · Epidemiological study designs",
                  description: "Descriptive, analytic and experimental studies: three questions that identify a design; case reports and case series, cross-sectional and ecological studies (ecological fallacy); cohort and case–control studies with the 2 × 2 table, relative risk, risk difference and odds ratio (worked examples, the Dunedin cohort, Doll and Hill); randomised controlled and cluster trials, allocation concealment, placebo and active controls, blinding by role, before–after and crossover designs, trial purpose and phases; chance, selection and information bias, confounding with a worked stratification example; when the OR approximates the RR; Bradford Hill's viewpoints and the levels of evidence.",
                  tags: ["epidemiology", "study designs", "cohort", "case–control", "RCT"],
                  date: "2026-11-03",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-10-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-public-health-study-designs-en.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-public-health-study-designs-en.html" }
                  ]
                },
                {
                  "title": "Class 11 · Cohort studies and risk assessment",
                  "description": "A full 90-minute practical: cohort assembly and at-risk denominators; risk, RR and risk difference; attributable fractions among exposed people and in the population; absolute and relative preventive effects, NNT and baseline risk; person-time, missing outcomes, confounding and confidence intervals. Hypothetical dental datasets, independent exercises and checked answers.",
                  "tags": [
                    "epidemiology",
                    "cohort",
                    "risk"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-11-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-public-health-cohort-risk-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-public-health-cohort-risk-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 12 · Case–control studies and the odds ratio",
                  "description": "A full 90-minute practical: source population and incident cases; control selection; exposure odds and unmatched OR; why sampled row totals do not estimate population risk; rare-outcome approximation, risk-set sampling, nested studies, selection and recall bias, matching, confounding and uncertainty. Hypothetical calculations and critical appraisal with answers.",
                  "tags": [
                    "epidemiology",
                    "case–control",
                    "OR"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-12-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-public-health-case-control-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-public-health-case-control-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 13 · Questionnaire and interview",
                  "description": "Lecture: empirical sociological research in dentistry — stages and study programme, operationalisation, sampling and representativeness, full classification of questions, wording errors, constructing a questionnaire and codebook (annotated dental example), reliability and validity, types of survey, standardised and in-depth interview, focus groups.",
                  "tags": [
                    "sociological methods",
                    "questionnaire",
                    "interview"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-13-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-public-health-questionnaire-interview-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-public-health-questionnaire-interview-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 14 · Observation and documentary methods",
                  "description": "Lecture: types and procedure of observation, observer roles, observation chart with dental examples, observer errors, reactivity and kappa; documentary method — types of documents, NSI/NCPHA/NHIF/NHIS sources, document assessment, content analysis with units, categories and coding sheet; triangulation, mixed methods and comparison of the four methods.",
                  "tags": [
                    "sociological methods",
                    "observation",
                    "documentary method"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-14-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-public-health-observation-documentary-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-public-health-observation-documentary-en.html"
                    }
                  ]
                }
              ],
              handouts: [
                {
                  title: "Class 1 · Reading a population and spending a budget",
                  description:
                    "A 15-minute reading followed by a 75-minute group exercise: correcting common misconceptions, interpreting DMFT and the care index across three districts, classifying preventive measures, and allocating a limited prevention budget. Model answers included.",
                  tags: ["assignment", "indicators", "prevention", "case analysis"],
                  date: "2026-09-13",
                  version: "1.0",
                  files: [],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-public-health-introduction.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-public-health-introduction.html" }
                  ]
                }
              ]
            }
          ]
        },
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Материали за упражненията по обществено дентално здраве.",
              lectures: [
                {
                  title: "Упражнение 2 · Информирано съгласие",
                  description: "Общо с медицинската етика: съгласието като процес — пет елемента и четири етични основания; какво разяснява лекуващият лекар (Закон за здравето, чл. 88), писмена форма и право да не знаеш; дееспособност и способност за вземане на решение; кой дава съгласие по чл. 87 и какво решават сами непълнолетните от 16 години (Наредба № 8/2018); информиран отказ, чл. 89, ал. 2 срещу чл. 90, ал. 4, кръвопреливане, лечение против волята и предварително изразени желания; документиране — с дванадесет казуса.",
                  tags: ["етика", "информирано съгласие", "здравно законодателство"],
                  date: "2026-11-01",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-02-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-informed-consent-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-informed-consent-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 3 · Медицинска тайна",
                  description: "Медицинска тайна: етични основания, българско право, ХИВ, генетична информация, ЕСПЧ, дигитална поверителност и четирите вида отговорност — 52 страници, 10 казуса с ключови моменти; 90 минути.",
                  tags: ["етика", "медицинска тайна", "здравно законодателство", "правна отговорност"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-03-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-confidentiality-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-confidentiality-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 4 · Хронично болният пациент, взаимоотношения и правна отговорност",
                  description: "Общо с медицинската етика: хронично болният пациент, патерналистичен, автономен, бизнес модел и договорен модел на взаимоотношението, споделено вземане на решения, истината и професионалните граници, колегиалност, четирите вида правна отговорност и практиката на ЕСПЧ за медицинската небрежност — със седем казуса.",
                  tags: ["етика", "хронично заболяване", "лекар – пациент", "колегиалност", "правна отговорност", "ЕСПЧ"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-04-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-chronic-relationship-liability-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-chronic-relationship-liability-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 5 · Терминално болният пациент, палиативни грижи, евтаназия и асистирано самоубийство",
                  description: "Общо с медицинската етика: умиращият пациент и истината, палиативни грижи и българската правна рамка, обезболяване и двоен ефект, незапочване и прекратяване на лечение, решения за реанимация и предварителни указания, палиативна седация, евтаназия и асистирано самоубийство в българското и сравнителното право (ноември 2026 г.), практика на ЕСПЧ и данните за „хлъзгавия склон“ — с десет казуса.",
                  tags: ["етика", "край на живота", "палиативни грижи", "палиативна седация", "евтаназия", "асистирано самоубийство", "ЕСПЧ"],
                  date: "2026-11-23",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-05-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-end-of-life-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-end-of-life-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 6 · Трансплантация и изследвания с хора и животни",
                  description: "Общо с медицинската етика: история и видове трансплантация; мозъчна смърт и установяването ѝ по Наредба № 14; модели на съгласие и редът за изразяване на несъгласие в България; живият донор, децата и кръстосаното донорство; справедливо разпределение по алгоритъма на ИАМН; трафик на органи (Истанбул, СЗО, Съвет на Европа) и ксенотрансплантация, с бележки за денталната медицина; история и принципи на етиката на изследванията, информирано съгласие, уязвимост, плацебо (Хелзинки 2024), комисии по етика по Закона за здравето и ЗЛПХМ, Регламент 536/2014 и Добра клинична практика, научна почтеност и трите R при изследванията с животни. Десет казуса с ключови моменти.",
                  tags: ["етика", "трансплантация", "донорство", "етика на изследванията", "клинични изпитвания"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-06-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-transplantation-research-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-transplantation-research-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 7 · Етични и правни аспекти на човешката репродукция",
                  description: "Репродуктивна автономност; контрацепция и непълнолетни; аборт и възражение по съвест; стерилизация; асистирана репродукция, донорство и ембриони; пренатален скрининг и диагноза, ПГТ, CRISPR и митохондриално даряване — 73 страници, 10 казуса с ключови моменти; българско и сравнително право; 90 минути.",
                  tags: ["етика", "репродукция", "аборт", "стерилизация", "асистирана репродукция", "заместващо майчинство"],
                  date: "2026-11-29",
                  version: "2.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/ethics-07-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/medical-ethics-reproduction-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/medical-ethics-reproduction-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 8 · Основи на епидемиологията",
                  description: "Първото упражнение от епидемиологичната част, от нулата: определение и приложения на епидемиологията, клиничният и популационният въпрос, кратка история и историята на флуорида (Маккей, Дийн, Гранд Рапидс), описание на проблема чрез „кой, къде, кога“, епидемиологична триада и триада на Keyes, естествен ход на кариеса и нива на профилактика, айсберг на заболеваемостта, определение на случай и избор на знаменател (деца или зъби) и мерките за честота с решени примери — пропорция, коефициент и отношение, моментна и периодна болестност, кумулативна заболеваемост, коефициент на заболеваемост с човеко-време, P ≈ IR × D, смъртност, пропорционална смъртност и леталитет, груби коефициенти и претеглена пряка стандартизация по възраст — и основните източници на данни в България, включително защо посещенията в практиката не са болестност в населението. Видовете проучвания са в упражнение 10.",
                  tags: ["епидемиология", "мерки за честота", "болестност", "заболеваемост", "стандартизация"],
                  date: "2026-11-03",
                  version: "1.1",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/dental-08-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/dental-public-health-epidemiology-basics-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/dental-public-health-epidemiology-basics-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 9 · Епидемиология на денталните заболявания",
                  description: "Индекси на оралното здраве с решени примери — DMFT/DMFS/dmft, зъби и повърхности, правилата на СЗО за D/F/M (временни обтурации, липсващи и изключени зъби, смесено съзъбие) с решен пример DMFT 4 и DMFS 12, Significant Caries Index и индекс на грижа, ICDAS и праговете D1/D3, CPITN и модифицираният CPI, PI, GI, OHI-S, индексът на Dean и индексът на общностна флуороза; калибриране на изследователите; методиката на СЗО за орални проучвания (индексни възрасти, pathfinder извадка) и целите до Глобалния план за действие 2023–2030; глобалното бреме и мястото на България; захари, флуорид, тютюн, HPV, подходът на общите рискови фактори и социалният градиент (кохортата от Дънидин).",
                  tags: ["епидемиология", "индекси на оралното здраве", "DMFT", "проучвания на СЗО", "рискови фактори"],
                  date: "2026-11-03",
                  version: "1.1",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/dental-09-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/dental-public-health-dental-epidemiology-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/dental-public-health-dental-epidemiology-bg.html" }
                  ]
                },
                {
                  title: "Упражнение 10 · Видове епидемиологични проучвания",
                  description: "Описателни, аналитични и експериментални проучвания: три въпроса, които разпознават дизайна; доклад и серия от случаи, срезово и екологично проучване (екологична заблуда); кохортно проучване и „случай–контрола“ с таблица 2 × 2, относителен риск, разлика в риска и отношение на шансовете (решени примери, кохортата от Дънидин, Дол и Хил); рандомизирани контролирани и клъстерни изпитвания, скриване на разпределението, плацебо и активна контрола, заслепяване по роли, дизайн „преди–след“ и кръстосан дизайн, цел и фази на изпитванията; случайна грешка, систематична грешка при подбора и информационна грешка, замъгляващ фактор с решен пример за стратификация; кога OR се доближава до RR; критериите на Брадфорд Хил и нивата на доказателствата.",
                  tags: ["епидемиология", "видове проучвания", "кохортно проучване", "случай–контрола", "РКИ"],
                  date: "2026-11-03",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/dental-10-bg.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-минутна подготовка", href: "15-minute-learning/dental-public-health-study-designs-bg.html" },
                    { label: "Задачи за студенти", href: "learning-tasks/dental-public-health-study-designs-bg.html" }
                  ]
                },
                {
                  "title": "Упражнение 11 · Кохортни проучвания и оценка на риска",
                  "description": "Пълно 90-минутно упражнение: формиране на кохорта и знаменатели в риск; риск, RR и разлика в риска; атрибутивни фракции сред експонираните и в популацията; абсолютен и относителен профилактичен ефект, NNT и изходен риск; човеко-време, липсващи изходи, замъгляване и доверителни интервали. Условни дентални данни, самостоятелни задачи и проверени отговори.",
                  "tags": [
                    "epidemiology",
                    "cohort",
                    "risk"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Слайдове (PDF)",
                      "href": "2026-2027-classes/dental-11-bg.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-минутна подготовка",
                      "href": "15-minute-learning/dental-public-health-cohort-risk-bg.html"
                    },
                    {
                      "label": "Задачи за студенти",
                      "href": "learning-tasks/dental-public-health-cohort-risk-bg.html"
                    }
                  ]
                },
                {
                  "title": "Упражнение 12 · Проучвания случай–контрола и отношение на шансовете",
                  "description": "Пълно 90-минутно упражнение: изходна популация и нови случаи; подбор на контроли; шансове за експозиция и несдвоен OR; защо извадковите редови сборове не дават популационен риск; рядък изход, рискови множества, вложени проучвания, грешки при подбора и припомнянето, съпоставяне, замъгляване и неопределеност. Условни изчисления и критична оценка с отговори.",
                  "tags": [
                    "epidemiology",
                    "case–control",
                    "OR"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Слайдове (PDF)",
                      "href": "2026-2027-classes/dental-12-bg.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-минутна подготовка",
                      "href": "15-minute-learning/dental-public-health-case-control-bg.html"
                    },
                    {
                      "label": "Задачи за студенти",
                      "href": "learning-tasks/dental-public-health-case-control-bg.html"
                    }
                  ]
                },
                {
                  "title": "Упражнение 13 · Анкетен метод и интервю",
                  "description": "Лекция: емпирично социологическо изследване в денталната медицина — етапи и програма, операционализация, извадка и представителност, пълна класификация на въпросите, грешки във формулировката, съставяне на анкетна карта и кодировъчна книга (анотиран дентален пример), надеждност и валидност, видове анкети, стандартизирано и дълбочинно интервю, фокус групи.",
                  "tags": [
                    "sociological methods",
                    "questionnaire",
                    "interview"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Слайдове (PDF)",
                      "href": "2026-2027-classes/dental-13-bg.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-минутна подготовка",
                      "href": "15-minute-learning/dental-public-health-questionnaire-interview-bg.html"
                    },
                    {
                      "label": "Задачи за студенти",
                      "href": "learning-tasks/dental-public-health-questionnaire-interview-bg.html"
                    }
                  ]
                },
                {
                  "title": "Упражнение 14 · Наблюдение и документален метод",
                  "description": "Лекция: видове и процедура на наблюдението, роли на наблюдателя, карта за наблюдение с дентални примери, грешки на наблюдателя, реактивност и каппа; документален метод — видове документи, източници НСИ/НЦОЗА/НЗОК/НЗИС, оценка на документите, анализ на съдържанието с единици, категории и кодировъчна карта; триангулация, смесени методи и сравнение на четирите метода.",
                  "tags": [
                    "sociological methods",
                    "observation",
                    "documentary method"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Слайдове (PDF)",
                      "href": "2026-2027-classes/dental-14-bg.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-минутна подготовка",
                      "href": "15-minute-learning/dental-public-health-observation-documentary-bg.html"
                    },
                    {
                      "label": "Задачи за студенти",
                      "href": "learning-tasks/dental-public-health-observation-documentary-bg.html"
                    }
                  ]
                }
              ],
              handouts: []
            }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------
       Social medicine with medical ethics — dental medicine (SMEEND),
       2nd year, English-taught, 2026/2027. Kostadin teaches the second
       part. Source decks: MEGA/TEACHING/DENTAL_SOCIAL_MED.
       ---------------------------------------------------------------- */
    {
      id: "social-medicine-dental",
      title: "Social medicine for dental students",
      blurb:
        "Practical classes for second-year dental medicine students: research methodology, literature review and critical appraisal, and the ethics and communication of dental practice.",
      languages: [
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "English-language dental medicine programme. Classes follow the lecturer’s teaching order.",
              lectures: [
                {
                  title: "Class 8 · From a clinical question to a research plan",
                  description: "Research versus clinical audit; classifying studies; FINER questions and PICO/PECO; aims, objectives and hypotheses; a decision tree of study designs with one real dental study for each (NHANES, HPV and oropharyngeal cancer, the Dunedin cohort, the OPT trial, Cochrane reviews, a qualitative study of dental anxiety); the research plan-programme — object and units of observation, sampling, a worked sample-size calculation, variables and DMFT, chance, bias and confounding, ethics approval under the Health Act, the analysis plan — and a worked plan for a caries survey of 15-year-olds in Plovdiv.",
                  tags: ["research methodology", "study design", "PICO", "sample size", "research ethics"],
                  date: "2026-11-01",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-socmed-08-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-social-medicine-research-methodology-en.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-social-medicine-research-methodology-en.html" }
                  ]
                },
                {
                  title: "Class 9 · Literature review, sources of information and critical appraisal",
                  description: "Types of review (narrative, scoping, systematic, meta-analysis, umbrella, rapid) with the Cochrane fluoride varnish review as the model; PRISMA 2020 and reading a forest plot; the new evidence pyramid; PubMed, MeSH, Cochrane, Scopus, Web of Science and Dentistry & Oral Sciences Source, and remote access through the MU-Plovdiv library; a live Boolean search on smoking and implant failure; reference managers; reporting guidelines and appraisal tools; a worked appraisal of the OPT trial; association versus effect; predatory journals.",
                  tags: ["literature review", "PubMed", "critical appraisal", "reporting guidelines", "evidence"],
                  date: "2026-11-01",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "2026-2027-classes/dental-socmed-09-en.pdf", kind: "pdf" }],
                  links: [
                    { label: "15-minute reading", href: "15-minute-learning/dental-social-medicine-literature-review-en.html" },
                    { label: "Student tasks", href: "learning-tasks/dental-social-medicine-literature-review-en.html" }
                  ]
                },
                {
                  "title": "Class 10 · Ethical principles in dental practice",
                  "description": "Morality, ethics, law and deontology; four ethical theories and principles; specification, balancing and critiques; international standards and the Bulgarian dental ethics code; informed participation, clinical indication, confidentiality, professional independence, fair access and dental case analysis.",
                  "tags": [
                    "dental ethics",
                    "ethical principles",
                    "professional duties",
                    "case analysis"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-10-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-ethical-principles-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-ethical-principles-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 11 · Sources of stress and burnout in dentistry",
                  "description": "Sources of stress in dental work and education; demands and resources; Maslach dimensions and WHO ICD-11 QD85; MBI, CBI and BAT; sourced prevalence in dentists and students; individual, team and organisational prevention; private unscored reflection, dental cases and an evaluated clinic improvement plan.",
                  "tags": [
                    "occupational stress",
                    "burnout",
                    "well-being",
                    "prevention"
                  ],
                  "date": "2026-11-12",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-11-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-stress-burnout-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-stress-burnout-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 12 · Communication skills in dental practice",
                  "description": "A lecture: the communication process and its barriers; verbal, paraverbal and non-verbal channels; models of the dentist–patient relationship (Szasz–Hollender, Emanuel and Emanuel, partnership); the Calgary–Cambridge consultation, ICE, chunk and check, teach-back, safety-netting and BATHE; empathy, NURSE, stages of change and motivational interviewing; shared decisions and risk in numbers; consent, refusal and the right not to know under the Health Act and the dental code; health literacy; dental anxiety, children, adolescents, older people, disability, interpreters and culture; anger, complaints, bad news, errors and apology; team communication, SBARR and records.",
                  "tags": [
                    "communication",
                    "informed consent",
                    "dental anxiety",
                    "empathy"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-12-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-communication-skills-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-communication-skills-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 13 · Communication in challenging clinical situations",
                  "description": "A lecture on eight dental scenarios built from the department's cases and the official task — anxiety and consent, shame and motivation, after-care and blame, an undisclosed anticoagulant, a child and parent, a language barrier, an angry patient, a suspicious lesion and refusal — each with its mechanism, evidence and law, a recommended structure, helpful and harmful phrases and an annotated model dialogue; a team and system analysis of an unrecorded allergy; how simulation, observation and feedback are used to learn these skills.",
                  "tags": [
                    "communication",
                    "difficult conversations",
                    "simulation",
                    "case analysis"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-13-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-role-plays-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-role-plays-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 13 · Role-play scenarios",
                  "description": "Ground rules for a safe simulation, three roles and three rounds, the observer checklist (Calgary–Cambridge) and how to give feedback; eight scenarios, each with a dentist card, a patient card and an observer focus (four from the course cases); and a whole-group SBAR exercise on an unrecorded penicillin allergy.",
                  "tags": [
                    "role play",
                    "communication",
                    "simulation",
                    "handout"
                  ],
                  "date": "2026-12-03",
                  "version": "1.0",
                  "files": [
                    {
                      "label": "Scenarios (PDF)",
                      "href": "2026-2027-classes/dental-socmed-13-en-role-play-scenarios.pdf",
                      "kind": "pdf"
                    }
                  ]
                },
                {
                  "title": "Class 14 · Analysing dentist–patient communication: the individual written assignment",
                  "description": "A lecture on how to analyse a communication case — description, analysis and evaluation; six analytical lenses; the mechanism from behaviour to consequence; reflective writing with Gibbs and Driscoll — with full model answers for both options of the department's assignment (analysis of a situation, or an educational dialogue), its three criteria of one point each, common mistakes and the case list. The assignment is written individually after the class.",
                  "tags": [
                    "assignment",
                    "communication",
                    "case analysis"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-14-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-written-assignment-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-written-assignment-en.html"
                    }
                  ]
                },
                {
                  "title": "Class 15 · Seminar: synthesis and exam preparation",
                  "description": "Structure and scoring of the SMME examination and how the assignments count; how to write a full-mark short answer; key concepts of classes 8–14 (research methods, literature review, ethical principles, stress and burnout, communication, analysis and reflection); connections and commonly confused pairs; three integrative dental cases with model answers; practice open and multiple-choice questions.",
                  "tags": [
                    "seminar",
                    "revision",
                    "exam preparation"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Slides (PDF)",
                      "href": "2026-2027-classes/dental-socmed-15-en.pdf",
                      "kind": "pdf"
                    }
                  ],
                  "links": [
                    {
                      "label": "15-minute reading",
                      "href": "15-minute-learning/dental-social-medicine-seminar-en.html"
                    },
                    {
                      "label": "Student tasks",
                      "href": "learning-tasks/dental-social-medicine-seminar-en.html"
                    }
                  ]
                }
              ],
              handouts: [
                {
                  title: "Class 9 · Optional task: critical analysis of a dental publication",
                  description: "An optional individual task — no deadline, not graded, written feedback only: a structured critical analysis (at most 1,000 words) of one published dental study, with the eight-section template, the feedback criteria and a shortlist of ten papers with DOIs.",
                  tags: ["assignment", "critical appraisal", "optional"],
                  date: "2026-11-01",
                  version: "1.0",
                  files: [{ label: "Handout (PDF)", href: "2026-2027-classes/dental-socmed-09-en-assignment.pdf", kind: "pdf" }]
                },
                {
                  "title": "Class 14 · Assignment handout: communicative skills of the dental practitioner",
                  "description": "The official task text, the two options and the three criteria (3 points); how to analyse and reflect; the department's five cases and four additional situations with analysis questions; worked examples for both options; practical arrangements (written after class 14), a self-check and an observation checklist.",
                  "tags": [
                    "assignment",
                    "communication",
                    "handout"
                  ],
                  "date": "2026-11-29",
                  "version": "2.0",
                  "files": [
                    {
                      "label": "Handout (PDF)",
                      "href": "2026-2027-classes/dental-socmed-14-en-assignment.pdf",
                      "kind": "pdf"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "epidemiology",
      title: "Applied epidemiology",
      blurb:
        "Measuring disease in populations, epidemiological study designs, clinical trials and non-interventional studies, and the interpretation of epidemiological evidence.",
      languages: [
        {
          code: "en",
          label: "English",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "This section is growing — more slides and seminars are added as the course develops.",
              lectures: [
                {
                  title: "Lecture · Applied epidemiology — full course lecture",
                  description:
                    "The complete lecture deck for the applied epidemiology course: measures of frequency and association, study designs, bias and confounding, and screening.",
                  tags: ["lecture", "study design", "measures"],
                  date: "2025-09-29",
                  version: "1.0",
                  files: [{ label: "Slides (PDF)", href: "slides/epidemiology-en/applied-epidemiology-lecture.pdf", kind: "pdf" }]
                }
              ],
              handouts: []
            }
          ]
        },
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2025-2026",
              label: "2025/2026",
              note: "Семинари по приложна епидемиология — дизайн на клиничните изпитвания и неинтервенционалните проучвания.",
              lectures: [
                {
                  title: "Семинар 1 · Описателна епидемиология. Метаанализи",
                  description: "Описателни дизайни, систематични прегледи и метаанализ.",
                  tags: ["метаанализ", "описателна епидемиология"],
                  date: "2025-10-06",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/trials-bg/seminar-01.pdf", kind: "pdf" }]
                },
                {
                  title: "Семинар 2 · Дизайн на клиничните изпитвания и неинтервенционалните проучвания",
                  description: "Фази на клиничните изпитвания, рандомизация и заслепяване.",
                  tags: ["клинични изпитвания", "дизайн"],
                  date: "2025-10-20",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/trials-bg/seminar-02.pdf", kind: "pdf" }]
                },
                {
                  title: "Семинар 3 · Дизайн на клиничните изпитвания и неинтервенционалните проучвания",
                  description: "Неинтервенционални проучвания, регистри и анализ на реални данни.",
                  tags: ["неинтервенционални проучвания", "реални данни"],
                  date: "2025-11-03",
                  version: "1.0",
                  files: [{ label: "Слайдове (PDF)", href: "slides/trials-bg/seminar-03.pdf", kind: "pdf" }]
                }
              ],
              handouts: []
            },
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Семинари 1–3 (18–20.01.2027) по дизайн на клиничните изпитвания и неинтервенционните проучвания — един файл за трите семинара.",
              lectures: [
                {
                  title: "Семинари 1–3 · Дизайн на клиничните изпитвания и неинтервенционните проучвания",
                  description: "Един файл за трите семинара в четири части: I — история на епидемиологията (от Граунт, Панум на Фарьорските острови и Сноу до талидомида и ICH E6(R3)); II — описателна епидемиология (определения, естествена история на заболяването и нива на профилактика, мерки за честота, стандартизация, описателни дизайни, международни и български източници на данни — НСИ, НЦОЗА, НЗИС, НОИ, ТЕЛК, регистрация на смърт и раждане); III — аналитична епидемиология и неинтервенционни проучвания (причинност, мерки за асоциация, кохортни и „случай–контрола“, систематични грешки и замъгляване, RWE, PASS/PAES, метаанализ); IV — експериментална епидемиология и клинични изпитвания (фази, рандомизация, заслепяване, non-inferiority, ITT, NNT/NNH, CONSORT, Регламент 536/2014).",
                  tags: ["клинични изпитвания", "неинтервенционни проучвания", "епидемиология", "RCT", "фармакоепидемиология"],
                  date: "2026-12-24",
                  version: "2.3",
                  files: [{ label: "Слайдове (PDF)", href: "2026-2027-classes/trials-full-bg.pdf", kind: "pdf" }]
                }
              ],
              handouts: []
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "ai-in-medicine",
      title: "Artificial intelligence in medicine",
      blurb:
        "Elective course (СИП · Изкуствен интелект в медицината) covering clinical AI, medical research workflows, critical appraisal, and ethical and regulatory aspects.",
      languages: [
        {
          code: "bg",
          label: "Български",
          years: [
            {
              id: "2026-2027",
              label: "2026/2027",
              note: "Свободноизбираема дисциплина (СИП) „Изкуствен интелект в медицината“ — материалите се добавят поетапно.",
              lectures: [],
              handouts: []
            }
          ]
        }
      ]
    }
  ],

  /* Interactive study notebooks — shown as a separate strip below the browser. */
  notebooks: [
    { title: "Social medicine", href: "https://notebooklm.google.com/notebook/8239ce6e-f545-4cca-b3b3-a808487a6ce2" },
    { title: "Biostatistics", href: "https://notebooklm.google.com/notebook/4a653e2e-14e0-4ffe-8ac7-942fa7b0c100" },
    { title: "Bioethics", href: "https://notebooklm.google.com/notebook/5344e475-f3d5-407f-b276-e349afcadb89" },
    { title: "Epidemiology", href: "https://notebooklm.google.com/notebook/6306fd66-2009-4131-84be-79b7201eb536" },
    { title: "Hygiene", href: "https://notebooklm.google.com/notebook/00a56955-d080-48d3-bdd9-899ea473a7fd" }
  ]
};
