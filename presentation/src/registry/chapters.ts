import type { ChapterDef } from "./types";

import ColdopenChapter from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";

import WhatIsItChapter from "../chapters/02-what-is-it/WhatIsIt";
import { narrations as whatIsItNarrations } from "../chapters/02-what-is-it/narrations";

import MisdiagnosisChapter from "../chapters/03-misdiagnosis/Misdiagnosis";
import { narrations as misdiagnosisNarrations } from "../chapters/03-misdiagnosis/narrations";

import SymptomsChapter from "../chapters/04-symptoms/Symptoms";
import { narrations as symptomsNarrations } from "../chapters/04-symptoms/narrations";

import HowToTellChapter from "../chapters/05-how-to-tell/HowToTell";
import { narrations as howToTellNarrations } from "../chapters/05-how-to-tell/narrations";

import MechanismChapter from "../chapters/06-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/06-mechanism/narrations";

import ClosingChapter from "../chapters/07-closing/Closing";
import { narrations as closingNarrations } from "../chapters/07-closing/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "误诊钩子",
    narrations: coldopenNarrations,
    Component: ColdopenChapter,
  },
  {
    id: "what-is-it",
    title: "问题真身",
    narrations: whatIsItNarrations,
    Component: WhatIsItChapter,
  },
  {
    id: "misdiagnosis",
    title: "误诊名单",
    narrations: misdiagnosisNarrations,
    Component: MisdiagnosisChapter,
  },
  {
    id: "symptoms",
    title: "典型症状",
    narrations: symptomsNarrations,
    Component: SymptomsChapter,
  },
  {
    id: "how-to-tell",
    title: "初步判断",
    narrations: howToTellNarrations,
    Component: HowToTellChapter,
  },
  {
    id: "mechanism",
    title: "卡压机制",
    narrations: mechanismNarrations,
    Component: MechanismChapter,
  },
  {
    id: "closing",
    title: "收尾",
    narrations: closingNarrations,
    Component: ClosingChapter,
  },
];
