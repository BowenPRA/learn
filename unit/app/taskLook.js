// How a task looks on the unit page: its picture and its colour (a tile's face and the
// darker edge under it, as on the Dashboard). A task takes its kind's look unless
// src/data/units.js gives it its own `icon` or `tone`.
import { AreaChart, ArrowLeftRight, BookOpen, Calculator, Clapperboard, ClipboardCheck, Cylinder, Diamond, Divide, DraftingCompass, Drum, FileText, Flame, FlaskConical, Globe, Languages, Layers, Lightbulb, Moon, Mountain, NotebookPen, PenLine, Plus, Puzzle, Radar, Scale, Scissors, Search, Shapes, Sigma, Sparkles, Spline, Superscript, Target, TrendingUp, Waves, Wrench } from 'lucide-react'

// AreaChart, Cylinder and Sigma: Year 12 Maths 4's Areas, Volumes and Integrate (7 December 2026)
const ICONS = { AreaChart, ArrowLeftRight, BookOpen, Calculator, Clapperboard, ClipboardCheck, Cylinder, Diamond, Divide, DraftingCompass, Drum, FileText, Flame, FlaskConical, Globe, Languages, Layers, Lightbulb, Moon, Mountain, NotebookPen, PenLine, Plus, Puzzle, Radar, Scale, Scissors, Search, Shapes, Sigma, Sparkles, Spline, Superscript, Target, TrendingUp, Waves, Wrench }

const TONES = {
  slate: ['#64748b', '#475569'],
  green: ['#47a602', '#398501'],
  orange: ['#e06c00', '#b85c00'],
  blue: ['#2563eb', '#1d4ed8'],
  navy: ['#1a5fa8', '#134a85'],
  sky: ['#099adf', '#077cb3'],
  violet: ['#8b5cf6', '#6d28d9'],
  rose: ['#f43f5e', '#be123c'],
  teal: ['#12a494', '#0e8376'],
}

const KIND = {
  notes: { icon: 'FileText', tone: 'slate' },
  words: { icon: 'Languages', tone: 'green' },
  engine: { icon: 'Puzzle', tone: 'sky' },
  steps: { icon: 'NotebookPen', tone: 'orange' },
  quiz: { icon: 'ClipboardCheck', tone: 'blue' },
  writing: { icon: 'PenLine', tone: 'violet' },
}

export function taskLook(task) {
  const kind = KIND[task.kind] || KIND.engine
  const [face, edge] = TONES[task.tone] || TONES[kind.tone]
  return { Icon: ICONS[task.icon] || ICONS[kind.icon], face, edge }
}
