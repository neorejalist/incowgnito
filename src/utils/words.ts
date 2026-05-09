import { randomInt } from "crypto";

const WORD_COUNT = 4;

const WORDS: readonly string[] = [
  // Colors
  "amber", "azure", "beige", "black", "blue", "brown", "coral", "cream",
  "crimson", "cyan", "gold", "green", "grey", "indigo", "ivory", "khaki",
  "lavender", "lime", "maroon", "mint", "navy", "olive", "orange", "peach",
  "pink", "plum", "purple", "red", "rose", "ruby", "sage", "silver",
  "slate", "tan", "teal", "violet", "white", "yellow",
  // Animals
  "badger", "bear", "beaver", "bison", "boar", "buck", "camel", "cat",
  "cobra", "crane", "crow", "deer", "dove", "duck", "eagle", "elk",
  "falcon", "finch", "fox", "frog", "goat", "goose", "hawk", "heron",
  "horse", "hound", "ibis", "jaguar", "jay", "kite", "lark", "lion",
  "lynx", "mink", "mole", "moose", "mouse", "mule", "newt", "otter",
  "owl", "panda", "pike", "quail", "rabbit", "raven", "robin", "seal",
  "shark", "sheep", "shrew", "skunk", "snail", "snake", "sparrow", "stag",
  "stork", "swan", "tiger", "toad", "trout", "viper", "vole", "wasp",
  "weasel", "whale", "wolf", "wren",
  // Nature
  "bay", "beach", "bluff", "bog", "brook", "canyon", "cave", "cliff",
  "cloud", "coast", "creek", "dune", "dust", "field", "fjord", "flame",
  "flood", "fog", "forest", "frost", "gale", "glade", "glen", "grove",
  "gulf", "hill", "ice", "island", "jungle", "lake", "marsh", "meadow",
  "mist", "moon", "moss", "ocean", "peak", "pine", "plain", "pond",
  "rain", "rapid", "reef", "ridge", "river", "rock", "sand", "shore",
  "sky", "sleet", "snow", "star", "storm", "stream", "sun", "swamp",
  "tide", "vale", "valley", "vapor", "wave", "wind",
  // Adjectives
  "bold", "brave", "bright", "brisk", "calm", "clear", "cold", "cool",
  "crisp", "dark", "deep", "dense", "dry", "fair", "fast", "firm",
  "flat", "fleet", "free", "fresh", "full", "glad", "grand", "grim",
  "harsh", "keen", "kind", "large", "light", "long", "loud", "mild",
  "narrow", "near", "new", "odd", "old", "pale", "pure", "quick",
  "quiet", "rapid", "raw", "rich", "rough", "round", "sharp", "short",
  "slim", "slow", "small", "smooth", "soft", "solid", "still", "strong",
  "swift", "tall", "thick", "thin", "tough", "true", "vast", "warm",
  "wide", "wild", "wise",
];

export const generateWordLocalPart = (): string =>
  Array.from({ length: WORD_COUNT }, () => WORDS[randomInt(WORDS.length)]).join("-");
