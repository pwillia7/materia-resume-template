'use client'

// materia-ui ships without a 'use client' directive, and most of its parts use hooks.
// Server components import from here so the boundary lands in one place.
export {
  Window,
  Badge,
  Button,
  CharacterCard,
  Counter,
  DialogBox,
  Gauge,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Slider,
  StatTable,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Skeleton,
  Spinner,
} from '@bruceblay/materia-ui'
