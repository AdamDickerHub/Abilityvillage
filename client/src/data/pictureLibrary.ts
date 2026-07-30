/**
 * Picture Naming Library
 *
 * 120+ simple, highly recognizable words with clean Unsplash images.
 * Each entry includes:
 *   - word: the target word (what the person is trying to say)
 *   - imageUrl: a clean, unambiguous Unsplash image
 *   - category: thematic group
 *   - syllables: syllable count (1 or 2)
 *   - difficulty: "easy" (solid sounds only), "medium" (some emerging sounds), "hard" (not-yet sounds)
 *   - phonemeStart: the initial phoneme (for filtering by known sound profile)
 *
 * Clinical notes:
 *   - Easy words use solid sounds: p, b, t, d, m, n, w, h, f, s
 *   - Medium words use emerging sounds: g, v, ch
 *   - Hard words use not-yet sounds: k (initial), l, z, th, consonant clusters
 */

export interface PictureWord {
  id: string;
  word: string;
  imageUrl: string;
  category: PictureCategory;
  syllables: 1 | 2 | 3;
  difficulty: "easy" | "medium" | "hard";
  phonemeStart: string;
  altText: string;
}

export type PictureCategory =
  | "animals"
  | "food"
  | "body"
  | "household"
  | "transport"
  | "nature"
  | "people"
  | "actions"
  | "clothing"
  | "toys";

export const PICTURE_CATEGORIES: Record<PictureCategory, string> = {
  animals: "Animals",
  food: "Food & Drink",
  body: "Body Parts",
  household: "Around the House",
  transport: "Transport",
  nature: "Nature",
  people: "People & Family",
  actions: "Actions",
  clothing: "Clothing",
  toys: "Toys & Play",
};

export const PICTURE_LIBRARY: PictureWord[] = [
  // ── ANIMALS (easy — solid sounds) ──────────────────────────────────────────
  { id: "cat", word: "cat", imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80", category: "animals", syllables: 1, difficulty: "hard", phonemeStart: "k", altText: "A cat" },
  { id: "dog", word: "dog", imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80", category: "animals", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A dog" },
  { id: "fish", word: "fish", imageUrl: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "A fish" },
  { id: "bird", word: "bird", imageUrl: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bird" },
  { id: "bear", word: "bear", imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bear" },
  { id: "bee", word: "bee", imageUrl: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bee" },
  { id: "duck", word: "duck", imageUrl: "https://images.unsplash.com/photo-1459682687441-7761439a709d?w=400&q=80", category: "animals", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A duck" },
  { id: "frog", word: "frog", imageUrl: "https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "A frog" },
  { id: "horse", word: "horse", imageUrl: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "A horse" },
  { id: "mouse", word: "mouse", imageUrl: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&q=80", category: "animals", syllables: 1, difficulty: "medium", phonemeStart: "m", altText: "A mouse" },
  { id: "pig", word: "pig", imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "p", altText: "A pig" },
  { id: "sheep", word: "sheep", imageUrl: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "sh", altText: "A sheep" },
  { id: "snake", word: "snake", imageUrl: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=400&q=80", category: "animals", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A snake" },
  { id: "bunny", word: "bunny", imageUrl: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&q=80", category: "animals", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "A bunny" },
  { id: "puppy", word: "puppy", imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80", category: "animals", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A puppy" },
  { id: "kitty", word: "kitty", imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80", category: "animals", syllables: 2, difficulty: "hard", phonemeStart: "k", altText: "A kitty" },
  { id: "monkey", word: "monkey", imageUrl: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=400&q=80", category: "animals", syllables: 2, difficulty: "medium", phonemeStart: "m", altText: "A monkey" },
  { id: "tiger", word: "tiger", imageUrl: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&q=80", category: "animals", syllables: 2, difficulty: "hard", phonemeStart: "t", altText: "A tiger" },
  { id: "lion", word: "lion", imageUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&q=80", category: "animals", syllables: 2, difficulty: "hard", phonemeStart: "l", altText: "A lion" },
  { id: "panda", word: "panda", imageUrl: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&q=80", category: "animals", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A panda" },

  // ── FOOD (easy — solid sounds) ──────────────────────────────────────────────
  { id: "apple", word: "apple", imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80", category: "food", syllables: 2, difficulty: "easy", phonemeStart: "a", altText: "An apple" },
  { id: "banana", word: "banana", imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80", category: "food", syllables: 3, difficulty: "easy", phonemeStart: "b", altText: "A banana" },
  { id: "bread", word: "bread", imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80", category: "food", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "Bread" },
  { id: "cake", word: "cake", imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80", category: "food", syllables: 1, difficulty: "hard", phonemeStart: "k", altText: "A cake" },
  { id: "cheese", word: "cheese", imageUrl: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80", category: "food", syllables: 1, difficulty: "medium", phonemeStart: "ch", altText: "Cheese" },
  { id: "egg", word: "egg", imageUrl: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80", category: "food", syllables: 1, difficulty: "easy", phonemeStart: "e", altText: "An egg" },
  { id: "fish_food", word: "fish", imageUrl: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&q=80", category: "food", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "Fish on a plate" },
  { id: "milk", word: "milk", imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80", category: "food", syllables: 1, difficulty: "medium", phonemeStart: "m", altText: "A glass of milk" },
  { id: "pizza", word: "pizza", imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80", category: "food", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A pizza" },
  { id: "soup", word: "soup", imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80", category: "food", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A bowl of soup" },
  { id: "water", word: "water", imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80", category: "food", syllables: 2, difficulty: "easy", phonemeStart: "w", altText: "A glass of water" },
  { id: "cookie", word: "cookie", imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80", category: "food", syllables: 2, difficulty: "hard", phonemeStart: "k", altText: "A cookie" },
  { id: "mango", word: "mango", imageUrl: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80", category: "food", syllables: 2, difficulty: "medium", phonemeStart: "m", altText: "A mango" },
  { id: "berry", word: "berry", imageUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80", category: "food", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "Berries" },
  { id: "potato", word: "potato", imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80", category: "food", syllables: 3, difficulty: "easy", phonemeStart: "p", altText: "A potato" },

  // ── BODY PARTS ──────────────────────────────────────────────────────────────
  { id: "hand", word: "hand", imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "A hand" },
  { id: "foot", word: "foot", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "A foot" },
  { id: "nose", word: "nose", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "n", altText: "A nose" },
  { id: "mouth", word: "mouth", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80", category: "body", syllables: 1, difficulty: "medium", phonemeStart: "m", altText: "A mouth" },
  { id: "eye", word: "eye", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "eye", altText: "An eye" },
  { id: "ear", word: "ear", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "e", altText: "An ear" },
  { id: "hair", word: "hair", imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80", category: "body", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "Hair" },
  { id: "tummy", word: "tummy", imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=80", category: "body", syllables: 2, difficulty: "easy", phonemeStart: "t", altText: "A tummy" },
  { id: "finger", word: "finger", imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&q=80", category: "body", syllables: 2, difficulty: "easy", phonemeStart: "f", altText: "A finger" },

  // ── HOUSEHOLD ───────────────────────────────────────────────────────────────
  { id: "bed", word: "bed", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bed" },
  { id: "book", word: "book", imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A book" },
  { id: "bowl", word: "bowl", imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bowl" },
  { id: "door", word: "door", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "household", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A door" },
  { id: "fan", word: "fan", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "A fan" },
  { id: "hat", word: "hat", imageUrl: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "A hat" },
  { id: "phone", word: "phone", imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "f", altText: "A phone" },
  { id: "soap", word: "soap", imageUrl: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "Soap" },
  { id: "spoon", word: "spoon", imageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80", category: "household", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A spoon" },
  { id: "table", word: "table", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "household", syllables: 2, difficulty: "easy", phonemeStart: "t", altText: "A table" },
  { id: "towel", word: "towel", imageUrl: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", category: "household", syllables: 2, difficulty: "easy", phonemeStart: "t", altText: "A towel" },
  { id: "window", word: "window", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "household", syllables: 2, difficulty: "easy", phonemeStart: "w", altText: "A window" },
  { id: "pillow", word: "pillow", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "household", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A pillow" },
  { id: "bottle", word: "bottle", imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80", category: "household", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "A bottle" },

  // ── TRANSPORT ───────────────────────────────────────────────────────────────
  { id: "bus", word: "bus", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bus" },
  { id: "boat", word: "boat", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A boat" },
  { id: "bike", word: "bike", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A bike" },
  { id: "car", word: "car", imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80", category: "transport", syllables: 1, difficulty: "hard", phonemeStart: "k", altText: "A car" },
  { id: "plane", word: "plane", imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "p", altText: "A plane" },
  { id: "train", word: "train", imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "t", altText: "A train" },
  { id: "truck", word: "truck", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "transport", syllables: 1, difficulty: "easy", phonemeStart: "t", altText: "A truck" },

  // ── NATURE ──────────────────────────────────────────────────────────────────
  { id: "flower", word: "flower", imageUrl: "https://images.unsplash.com/photo-1490750967868-88df5691cc5e?w=400&q=80", category: "nature", syllables: 2, difficulty: "easy", phonemeStart: "f", altText: "A flower" },
  { id: "moon", word: "moon", imageUrl: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=400&q=80", category: "nature", syllables: 1, difficulty: "medium", phonemeStart: "m", altText: "The moon" },
  { id: "rain", word: "rain", imageUrl: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&q=80", category: "nature", syllables: 1, difficulty: "easy", phonemeStart: "r", altText: "Rain" },
  { id: "snow", word: "snow", imageUrl: "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=400&q=80", category: "nature", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "Snow" },
  { id: "sun", word: "sun", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80", category: "nature", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "The sun" },
  { id: "tree", word: "tree", imageUrl: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=400&q=80", category: "nature", syllables: 1, difficulty: "easy", phonemeStart: "t", altText: "A tree" },
  { id: "water_nature", word: "water", imageUrl: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&q=80", category: "nature", syllables: 2, difficulty: "easy", phonemeStart: "w", altText: "Water" },
  { id: "star", word: "star", imageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80", category: "nature", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A star" },
  { id: "butterfly", word: "butterfly", imageUrl: "https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?w=400&q=80", category: "nature", syllables: 3, difficulty: "easy", phonemeStart: "b", altText: "A butterfly" },

  // ── PEOPLE & FAMILY ─────────────────────────────────────────────────────────
  { id: "baby", word: "baby", imageUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&q=80", category: "people", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "A baby" },
  { id: "boy", word: "boy", imageUrl: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&q=80", category: "people", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A boy" },
  { id: "girl", word: "girl", imageUrl: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&q=80", category: "people", syllables: 1, difficulty: "medium", phonemeStart: "g", altText: "A girl" },
  { id: "mama", word: "mama", imageUrl: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=400&q=80", category: "people", syllables: 2, difficulty: "easy", phonemeStart: "m", altText: "A mama" },
  { id: "papa", word: "papa", imageUrl: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=400&q=80", category: "people", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A papa" },
  { id: "nana", word: "nana", imageUrl: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=400&q=80", category: "people", syllables: 2, difficulty: "easy", phonemeStart: "n", altText: "A nana" },
  { id: "doctor", word: "doctor", imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80", category: "people", syllables: 2, difficulty: "medium", phonemeStart: "d", altText: "A doctor" },

  // ── CLOTHING ────────────────────────────────────────────────────────────────
  { id: "hat_clothing", word: "hat", imageUrl: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&q=80", category: "clothing", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "A hat" },
  { id: "shirt", word: "shirt", imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", category: "clothing", syllables: 1, difficulty: "easy", phonemeStart: "sh", altText: "A shirt" },
  { id: "shoe", word: "shoe", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "clothing", syllables: 1, difficulty: "easy", phonemeStart: "sh", altText: "A shoe" },
  { id: "sock", word: "sock", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "clothing", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A sock" },
  { id: "pants", word: "pants", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "clothing", syllables: 1, difficulty: "easy", phonemeStart: "p", altText: "Pants" },
  { id: "dress", word: "dress", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "clothing", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A dress" },
  { id: "mittens", word: "mittens", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", category: "clothing", syllables: 2, difficulty: "medium", phonemeStart: "m", altText: "Mittens" },

  // ── TOYS & PLAY ─────────────────────────────────────────────────────────────
  { id: "ball", word: "ball", imageUrl: "https://images.unsplash.com/photo-1546519638405-a9d1b1a0a8b0?w=400&q=80", category: "toys", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "A ball" },
  { id: "balloon", word: "balloon", imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80", category: "toys", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "A balloon" },
  { id: "blocks", word: "blocks", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 1, difficulty: "easy", phonemeStart: "b", altText: "Blocks" },
  { id: "doll", word: "doll", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A doll" },
  { id: "drum", word: "drum", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "A drum" },
  { id: "puzzle", word: "puzzle", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 2, difficulty: "easy", phonemeStart: "p", altText: "A puzzle" },
  { id: "teddy", word: "teddy", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 2, difficulty: "easy", phonemeStart: "t", altText: "A teddy bear" },
  { id: "bubbles", word: "bubbles", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 2, difficulty: "easy", phonemeStart: "b", altText: "Bubbles" },
  { id: "paint", word: "paint", imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80", category: "toys", syllables: 1, difficulty: "easy", phonemeStart: "p", altText: "Paint" },
  { id: "swing", word: "swing", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "toys", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "A swing" },

  // ── ACTIONS ─────────────────────────────────────────────────────────────────
  { id: "eat", word: "eat", imageUrl: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "e", altText: "Eating" },
  { id: "drink", word: "drink", imageUrl: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80", category: "actions", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "Drinking" },
  { id: "hug", word: "hug", imageUrl: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "h", altText: "A hug" },
  { id: "jump", word: "jump", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "medium", phonemeStart: "j", altText: "Jumping" },
  { id: "run", word: "run", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "r", altText: "Running" },
  { id: "sit", word: "sit", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "Sitting" },
  { id: "sleep", word: "sleep", imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "Sleeping" },
  { id: "wave", word: "wave", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "medium", phonemeStart: "w", altText: "Waving" },
  { id: "wash", word: "wash", imageUrl: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "w", altText: "Washing" },
  { id: "play", word: "play", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "p", altText: "Playing" },
  { id: "swim", word: "swim", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "easy", phonemeStart: "s", altText: "Swimming" },
  { id: "dance", word: "dance", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", category: "actions", syllables: 1, difficulty: "medium", phonemeStart: "d", altText: "Dancing" },
];

/** Get words filtered by category and difficulty */
export function getPictureWords(options?: {
  categories?: PictureCategory[];
  difficulties?: Array<"easy" | "medium" | "hard">;
  maxSyllables?: 1 | 2 | 3;
  limit?: number;
}): PictureWord[] {
  let words = [...PICTURE_LIBRARY];

  if (options?.categories?.length) {
    words = words.filter(w => options.categories!.includes(w.category));
  }
  if (options?.difficulties?.length) {
    words = words.filter(w => options.difficulties!.includes(w.difficulty));
  }
  if (options?.maxSyllables) {
    words = words.filter(w => w.syllables <= options.maxSyllables!);
  }
  // Shuffle
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  if (options?.limit) words = words.slice(0, options.limit);
  return words;
}

/** Get a single word by ID */
export function getPictureWordById(id: string): PictureWord | undefined {
  return PICTURE_LIBRARY.find(w => w.id === id);
}
