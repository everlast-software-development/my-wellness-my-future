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
import { pick } from '../../i18n/lang.js'

/*
 * The 10 wellness dimensions, shown in the carousel under the tree.
 * `name` is the English key other modules match on (categoriesContent.js
 * finds its icons by it); show `label`, which follows the page language.
 */
export const DIMENSIONS = [
  { name: 'Occupational', label: pick('Occupational', 'المهنية'), icon: Briefcase },
  { name: 'Quantum', label: pick('Quantum', 'الكمّية'), icon: Atom },
  { name: 'Financial', label: pick('Financial', 'المالية'), icon: Coins },
  { name: 'Emotional', label: pick('Emotional', 'العاطفية'), icon: Heart },
  { name: 'Mental', label: pick('Mental', 'الذهنية'), icon: Brain },
  { name: 'Social', label: pick('Social', 'الاجتماعية'), icon: Users },
  { name: 'Cultural', label: pick('Cultural', 'الثقافية'), icon: Landmark },
  { name: 'Physical', label: pick('Physical', 'الجسدية'), icon: Activity },
  { name: 'Intellectual', label: pick('Intellectual', 'الفكرية'), icon: BookOpen },
  { name: 'Environmental', label: pick('Environmental', 'البيئية'), icon: Sprout },
]
