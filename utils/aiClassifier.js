// ============================================================
// AI Complaint Classifier
// Keyword extraction, pattern matching, priority detection,
// suggested handler routing — simulates an NLP pipeline
// ============================================================

const categoryRules = [
  {
    category: "Electrical",
    keywords: ["socket","light","bulb","fan","electricity","switch","wire","electric","spark","sparking","power","charger","plug","wiring","shock","electrocute","short circuit","voltage","generator"],
    assignTo: "Mr. Yusuf Aliyu (Electrician)",
  },
  {
    category: "Plumbing",
    keywords: ["toilet","tap","water","pipe","flush","drain","leak","leaking","plumb","shower","sink","burst","overflow","drip","blocked drain","no water"],
    assignTo: "Mrs. Blessing Eze (Plumber)",
  },
  {
    category: "Furniture",
    keywords: ["bed","mattress","chair","table","wardrobe","shelf","desk","bunk","sofa","cabinet","drawer","locker","frame","broken bed","shaking"],
    assignTo: "Mr. Emeka Chukwu (Maintenance)",
  },
  {
    category: "Structural",
    keywords: ["window","door","wall","roof","ceiling","floor","crack","broken wall","leaking roof","glass","paint","plaster","tiles","stairs","railing"],
    assignTo: "Mr. Emeka Chukwu (Maintenance)",
  },
  {
    category: "Sanitation",
    keywords: ["dirty","clean","trash","waste","smell","odor","rats","cockroach","pest","garbage","bin","mold","fungus","hygiene","sweep","mopping"],
    assignTo: "Mr. Emeka Chukwu (Maintenance)",
  },
  {
    category: "Network",
    keywords: ["internet","wifi","network","connection","signal","router","cable","broadband","hotspot","slow internet","no signal"],
    assignTo: "IT Support",
  },
];

const HIGH_PRIORITY = ["spark","sparking","fire","flood","emergency","danger","urgent","injur","shock","electrocute","burst","gas","collapse","smoke","burning","short circuit"];
const MEDIUM_PRIORITY = ["broken","not work","cannot","damage","bad","leak","shak","crack","stuck","blocked","drip","smell","pest","rats"];

// ─── Core Classifier ───────────────────────────────────────

export function classifyComplaint(text) {
  if (!text || text.trim().length < 3) {
    return { category: "General", priority: "Low", assignTo: "Admin", confidence: 0, keywords: [] };
  }

  const lower = text.toLowerCase();
  let detectedCategory = "General";
  let detectedAssignTo = "Admin";
  let maxMatches = 0;
  let matchedKeywords = [];

  for (const rule of categoryRules) {
    const matched = rule.keywords.filter((kw) => lower.includes(kw));
    if (matched.length > maxMatches) {
      maxMatches = matched.length;
      detectedCategory = rule.category;
      detectedAssignTo = rule.assignTo;
      matchedKeywords = matched;
    }
  }

  const highMatched = HIGH_PRIORITY.filter((kw) => lower.includes(kw));
  const mediumMatched = MEDIUM_PRIORITY.filter((kw) => lower.includes(kw));

  let priority = "Low";
  if (highMatched.length > 0) priority = "High";
  else if (mediumMatched.length > 0) priority = "Medium";

  // Unique display keywords (category + priority signal words)
  const allKeywords = [...new Set([...matchedKeywords, ...highMatched, ...mediumMatched.slice(0, 2)])];

  const confidence = maxMatches > 0 ? Math.min(97, 55 + maxMatches * 18) : 15;

  return {
    category: detectedCategory,
    priority,
    assignTo: detectedAssignTo,
    confidence,
    keywords: allKeywords,
  };
}

// ─── Duplicate Detection ───────────────────────────────────

export function checkDuplicates(text, room, hostel, existingComplaints) {
  const { category } = classifyComplaint(text);

  const similar = existingComplaints.filter(
    (c) =>
      c.room === room &&
      c.hostel === hostel &&
      c.category === category &&
      c.status !== "Resolved"
  );

  if (similar.length >= 1) {
    return {
      isDuplicate: true,
      count: similar.length + 1,
      message: `Recurring issue in Room ${room} — ${similar.length + 1} similar reports`,
    };
  }

  return { isDuplicate: false, count: 0, message: "" };
}

// ─── Keyword Extractor (standalone) ────────────────────────

export function extractKeywords(text) {
  return classifyComplaint(text).keywords;
}

// ─── Color Helpers — dark theme ────────────────────────────

export function getPriorityColor(priority) {
  switch (priority) {
    case "High":   return { bg: "bg-red-500/10",    text: "text-red-400",    border: "border-red-500/20",    dot: "bg-red-500" };
    case "Medium": return { bg: "bg-amber-500/10",  text: "text-amber-400",  border: "border-amber-500/20",  dot: "bg-amber-500" };
    case "Low":    return { bg: "bg-emerald-500/10",text: "text-emerald-400",border: "border-emerald-500/20",dot: "bg-emerald-400" };
    default:       return { bg: "bg-white/5",       text: "text-white/40",   border: "border-white/10",      dot: "bg-white/30" };
  }
}

export function getStatusColor(status) {
  switch (status) {
    case "Pending":     return { bg: "bg-amber-500/10",  text: "text-amber-400",  border: "border-amber-500/20" };
    case "In Progress": return { bg: "bg-blue-500/10",   text: "text-blue-400",   border: "border-blue-500/20"  };
    case "Resolved":    return { bg: "bg-emerald-500/10",text: "text-emerald-400",border: "border-emerald-500/20" };
    default:            return { bg: "bg-white/5",       text: "text-white/40",   border: "border-white/10"     };
  }
}

export function getConfidenceLabel(confidence) {
  if (confidence >= 85) return { label: "Very High", color: "text-emerald-400" };
  if (confidence >= 65) return { label: "High",      color: "text-violet-400"  };
  if (confidence >= 40) return { label: "Medium",    color: "text-amber-400"   };
  return                       { label: "Low",       color: "text-red-400"     };
}

// ─── Category Icon (SVG key) ───────────────────────────────

export function getCategoryIcon(category) {
  const icons = {
    Furniture:   "chair",
    Electrical:  "bolt",
    Plumbing:    "drop",
    Structural:  "building",
    Sanitation:  "sparkles",
    Network:     "signal",
    General:     "document",
  };
  return icons[category] || "document";
}

// ─── Date Formatter ────────────────────────────────────────

export function formatDate(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
    " · " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}