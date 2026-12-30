// Darstellung der Themen in der Übersicht: Sachgebiet (Farbe der Karte,
// Zwischenüberschrift) und Symbol. Die Reihenfolge der Themen kommt aus
// meta.json; hier wird nur gruppiert.
//
// Eigene Themen eintragen: Themen-ID → [Sachgebiet, Symbol].
// Symbole: https://lucide.dev/icons (Name in CamelCase importieren).
// Farben: slate, blue, teal, violet, amber, rose (siehe Karte3D.tsx).
// Themen ohne Eintrag landen im Sachgebiet ihres "bereich" (grau, Buch-Symbol).
import {
  Blend,
  BookOpen,
  Bot,
  Brain,
  Briefcase,
  Building2,
  ChartLine,
  ChartPie,
  ClipboardList,
  Compass,
  Construction,
  Cpu,
  Dna,
  Drama,
  Eye,
  Factory,
  FileText,
  Fingerprint,
  Flame,
  FlaskConical,
  Fuel,
  GitFork,
  Globe,
  HandCoins,
  HandFist,
  House,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  Leaf,
  Luggage,
  MapPin,
  MapPinned,
  Megaphone,
  Microscope,
  PencilLine,
  Pickaxe,
  Plane,
  Pyramid,
  Recycle,
  Route,
  Scale,
  Scissors,
  Ship,
  Sprout,
  Store,
  Sun,
  Thermometer,
  Tractor,
  TrainFront,
  TreeDeciduous,
  Trees,
  Users,
  Wheat,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { KartenThema } from '../components/Karte3D'

interface Sachgebiet {
  titel: string
  thema: KartenThema
}

// Ein Sachgebiet pro Leitthema; der Titel steht schon als Abschnittsüberschrift (bereich).
const LT1: Sachgebiet = { titel: 'Leben und Energie', thema: 'amber' }
const LT2: Sachgebiet = { titel: 'Genetische Grundlagen des Lebens', thema: 'violet' }
const LT3: Sachgebiet = { titel: 'Entstehung und Entwicklung des Lebens', thema: 'rose' }
const LT4: Sachgebiet = { titel: 'Lebewesen in ihrer Umwelt', thema: 'teal' }
const LT5: Sachgebiet = { titel: 'Informationsverarbeitung in Lebewesen', thema: 'blue' }
const RES: Sachgebiet = { titel: 'Ressourcen', thema: 'teal' }
const WIR: Sachgebiet = { titel: 'Wirtschaft', thema: 'amber' }
const BEV: Sachgebiet = { titel: 'Bevölkerung', thema: 'violet' }
const STL: Sachgebiet = { titel: 'Stadt und Land', thema: 'blue' }
const RPL: Sachgebiet = { titel: 'Raumplanung', thema: 'rose' }
const TOP: Sachgebiet = { titel: 'Topics', thema: 'blue' }
const VOC: Sachgebiet = { titel: 'Vocabulary', thema: 'teal' }
const EXA: Sachgebiet = { titel: 'Exam Practice', thema: 'amber' }

const OPTIK: Record<string, [Sachgebiet, LucideIcon]> = {
  'lt1-biosysteme': [LT1, Microscope],
  'lt1-biomembranen': [LT1, Layers],
  'lt1-biochemie-enzyme': [LT1, FlaskConical],
  'lt1-zellatmung-gaerung': [LT1, Flame],
  'lt1-verfahren': [LT1, ClipboardList],

  'lt2-molekulargenetik': [LT2, Dna],
  'lt2-gentechnik': [LT2, Scissors],
  'lt2-vielfalt-vererbung': [LT2, Users],
  'lt2-verfahren': [LT2, ClipboardList],

  'lt3-abstammung': [LT3, GitFork],
  'lt3-biodiversitaet': [LT3, Sprout],
  'lt3-verhalten': [LT3, Users],
  'lt3-verfahren': [LT3, ClipboardList],

  'lt4-umweltfaktoren': [LT4, TreeDeciduous],
  'lt4-oekosysteme': [LT4, Recycle],
  'lt4-angewandte-oekologie': [LT4, Factory],
  'lt4-fotosynthese': [LT4, Sun],
  'lt4-verfahren': [LT4, ClipboardList],

  'lt5-neuronen-hormone': [LT5, Zap],
  'lt5-gehirn': [LT5, Brain],
  'lt5-verfahren': [LT5, ClipboardList],

  'ek1-agrarstruktur': [RES, Tractor],
  'ek2-intensivierung': [RES, Wheat],
  'ek3-agrarhandel': [RES, Globe],
  'ek4-zukunft-landwirtschaft': [RES, Sprout],
  'ek5-fossile-rohstoffe': [RES, Fuel],
  'ek6-metalle-syndrome': [RES, Pickaxe],
  'ek7-energie': [RES, Wind],
  'ek-ressourcen-fachbegriffe': [RES, BookOpen],
  'ek-ressourcen-abituraufgaben': [RES, ClipboardList],

  'ek8-sektoren-strukturwandel': [WIR, ChartPie],
  'ek9-industriestandorte': [WIR, MapPin],
  'ek10-altindustrie': [WIR, Factory],
  'ek11-innovation-cluster': [WIR, Cpu],
  'ek12-dienstleistungen': [WIR, Briefcase],
  'ek13-handel-global-cities': [WIR, Store],
  'ek14-tourismus': [WIR, Plane],
  'ek15-globalisierung': [WIR, Ship],
  'ek-wirtschaft-fachbegriffe': [WIR, BookOpen],
  'ek-wirtschaft-abituraufgaben': [WIR, ClipboardList],

  'ek16-demographischer-uebergang': [BEV, ChartLine],
  'ek17-altersstruktur': [BEV, Pyramid],
  'ek18-tragfaehigkeit': [BEV, Scale],
  'ek19-migration-ursachen': [BEV, Route],
  'ek20-migration-folgen': [BEV, HandCoins],
  'ek-bevoelkerung-fachbegriffe': [BEV, BookOpen],
  'ek-bevoelkerung-abituraufgaben': [BEV, ClipboardList],

  'ek21-verstaedterung': [STL, Building2],
  'ek22-stadtentwicklung': [STL, TrainFront],
  'ek23-stadtmodelle': [STL, LayoutGrid],
  'ek24-segregation-gentrifizierung': [STL, KeyRound],
  'ek25-laendlicher-raum': [STL, House],
  'ek26-nachhaltige-stadt': [STL, Trees],
  'ek-stadt-land-fachbegriffe': [STL, BookOpen],
  'ek-stadt-land-abituraufgaben': [STL, ClipboardList],

  'ek27-planung-grundlagen': [RPL, Compass],
  'ek28-bund-eu-foerderung': [RPL, Landmark],
  'ek29-land-region-gemeinde': [RPL, MapPinned],
  'ek30-grossprojekte': [RPL, Construction],
  'ek-raumplanung-fachbegriffe': [RPL, BookOpen],
  'ek-raumplanung-abituraufgaben': [RPL, ClipboardList],

  'en1-identity': [TOP, Fingerprint],
  'en2-diversity': [TOP, Blend],
  'en3-black-lives-matter': [TOP, HandFist],
  'en4-migration': [TOP, Luggage],
  'en5-ecology': [TOP, Leaf],
  'en6-climate-change': [TOP, Thermometer],
  'en7-activism': [TOP, Megaphone],
  'en8-us-political-system': [TOP, Landmark],
  'en9-dystopia': [TOP, Eye],
  'en10-technology': [TOP, Bot],
  'en11-shakespeare': [TOP, Drama],

  'en-vocab-identity': [VOC, Fingerprint],
  'en-vocab-diversity': [VOC, Blend],
  'en-vocab-black-lives-matter': [VOC, HandFist],
  'en-vocab-migration': [VOC, Luggage],
  'en-vocab-ecology': [VOC, Leaf],
  'en-vocab-climate-change': [VOC, Thermometer],
  'en-vocab-activism': [VOC, Megaphone],
  'en-vocab-us-political-system': [VOC, Landmark],
  'en-vocab-dystopia': [VOC, Eye],
  'en-vocab-technology': [VOC, Bot],
  'en-vocab-shakespeare': [VOC, Drama],

  'en-exam-skills': [EXA, PencilLine],
  'en-exam-tasks': [EXA, FileText],
}

export function themenOptik(id: string, bereich: string): { sachgebiet: Sachgebiet; Icon: LucideIcon } {
  const eintrag = OPTIK[id]
  return eintrag
    ? { sachgebiet: eintrag[0], Icon: eintrag[1] }
    : { sachgebiet: { titel: bereich, thema: 'slate' }, Icon: BookOpen }
}
