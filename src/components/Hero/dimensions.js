import {
  Activity,
  Atom,
  BookOpen,
  Briefcase,
  Brain,
  Coins,
  Heart,
  Landmark,
  Sprout,
  Users,
} from 'lucide-react'

/*
 * The 10 wellness dimensions, shown in the carousel under the tree.
 * `name` is the English key other modules match on (categoriesContent.js
 * finds its icons by it); show `label` in the page's language (`label[useLang()]`).
 */
export const DIMENSIONS = [
  { name: 'Occupational', label: { en: 'Occupational', ar: 'المهنية' }, icon: Briefcase },
  { name: 'Quantum', label: { en: 'Quantum', ar: 'الكمّية' }, icon: Atom },
  { name: 'Financial', label: { en: 'Financial', ar: 'المالية' }, icon: Coins },
  { name: 'Emotional', label: { en: 'Emotional', ar: 'العاطفية' }, icon: Heart },
  { name: 'Mental', label: { en: 'Mental', ar: 'الذهنية' }, icon: Brain },
  { name: 'Social', label: { en: 'Social', ar: 'الاجتماعية' }, icon: Users },
  { name: 'Cultural', label: { en: 'Cultural', ar: 'الثقافية' }, icon: Landmark },
  { name: 'Physical', label: { en: 'Physical', ar: 'الجسدية' }, icon: Activity },
  { name: 'Intellectual', label: { en: 'Intellectual', ar: 'الفكرية' }, icon: BookOpen },
  { name: 'Environmental', label: { en: 'Environmental', ar: 'البيئية' }, icon: Sprout },
]
