import * as Lucide from "lucide-react-native";

// Drop-in replacement for Feather icons from @expo/vector-icons.
// Uses SVG (via react-native-svg), so it needs no font file and works the same on Android, iOS and web.
const CANDIDATES = {
  "pie-chart": ["ChartPie", "PieChart"],
  home: ["House", "Home"],
  "x-circle": ["CircleX", "XCircle"],
  "minus-circle": ["CircleMinus", "MinusCircle"],
  "plus-circle": ["CirclePlus", "PlusCircle"],
  grid: ["LayoutGrid", "Grid3x3", "Grid"],
  "edit-3": ["PenLine", "Pencil", "Edit3"],
};

const pascal = (s) => s.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("");

function resolve(name) {
  const list = CANDIDATES[name] || [pascal(name)];
  for (const n of list) if (Lucide[n]) return Lucide[n];
  return Lucide.Circle;
}

export default function Icon({ name, size = 24, color = "#000", style }) {
  const Cmp = resolve(name);
  return <Cmp size={size} color={color} strokeWidth={2} style={style} />;
}
