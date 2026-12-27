export type HeightsWinner = {
  name: string;
  address: string;
  instagram?: string;
  comingSoon?: boolean;
  hobokenWinner?: boolean;
  addressPending?: boolean;
};

// Lineup transcribed from the owner's 2026 neighborhood map. Contact details
// checked against business websites, public listings, and the site's Bingo list.
// Unconfirmed contact details remain visibly marked, never guessed.
export const heightsWinners2026: HeightsWinner[] = [
  { name: "Àbáké Books & Cafe", address: "2 Webster Avenue", instagram: "abake.cafe" },
  { name: "Alessio’s", address: "99 Franklin Street", instagram: "alessios_cafe" },
  { name: "Andrea Salumeria", address: "247 Central Avenue, #A", instagram: "andreas_247central" },
  { name: "Atacama Clay Studio", address: "273 New York Avenue, Studio #1", instagram: "atacamaclay" },
  { name: "Baddie Tattoos", address: "195 New York Avenue, Basement Studio", instagram: "baddie.tatttoos" },
  { name: "Busy Bee Organics", address: "451 Palisade Avenue", instagram: "busybeeorganics" },
  { name: "Busy Bees of Palisade", address: "423 Palisade Avenue", instagram: "busybeesofpalisade" },
  { name: "Corto", address: "507 Palisade Avenue", instagram: "corto_jc" },
  { name: "Dulce De Leche Bakery", address: "376 Central Avenue", instagram: "dulcedelechebakery" },
  { name: "Erin Kumpf Acupuncture & Herbs", address: "7 Hutton Street", instagram: "erinkumpfacupunctureherbs" },
  { name: "Hudson City Kids", address: "474 Central Avenue", instagram: "hudsoncitykids" },
  { name: "Jane’s Matcha", address: "93 Franklin Street", instagram: "janesmatcha" },
  { name: "Kathleen Skincare", address: "523 Palisade Avenue", instagram: "kathleenskincare" },
  { name: "La Bodega Dominican Kitchen", address: "407 Palisade Avenue", instagram: "labodegajc" },
  { name: "Lucky Honeybee", address: "487 Palisade Avenue, Lower Level", instagram: "theluckyhoneybee" },
  { name: "Made of Leaves", address: "195 New York Avenue", instagram: "madeofleaves" },
  { name: "Marty’s", address: "488 Central Avenue", instagram: "martysnj" },
  { name: "Riverview Farmers Market", address: "Riverview-Fisk Park, 498 Palisade Avenue", instagram: "riverviewfarmersmarket" },
  { name: "Riverview Wine & Spirits", address: "43 Bowers Street", instagram: "riverviewwinejc" },
  { name: "Ruff to Fluff Bar", address: "580 Palisade Avenue", instagram: "ruff_tofluffbar" },
  { name: "Sol Spirit Yoga & Wellness", address: "523 Palisade Avenue", instagram: "solspiritstudios" },
  { name: "Spark Place", address: "411 Palisade Avenue, 1st Floor", instagram: "sparkplacejc" },
  { name: "Sure Things", address: "561 Palisade Avenue", instagram: "surethingsfintage" },
  { name: "Sushi Makoto", address: "365 Palisade Avenue" },
  { name: "The Alps", address: "351 Palisade Avenue", instagram: "thealpsjc" },
  { name: "The Cliff", address: "38 Congress Street", instagram: "thecliffjc" },
  { name: "Tom+Henry Barbershop", address: "590 Palisade Avenue", instagram: "tomhenrybarbershop" },
  { name: "Veloce Specialty Sandwiches", address: "457 Baldwin Avenue", instagram: "velocesandwiches" },
  // Between Two Slices' official site lists 485 Central; reporting lists 465.
  // Keep the street only until the owner confirms the storefront number.
  { name: "Between Two Slices", address: "Central Avenue", instagram: "betweentwoslicesjc", comingSoon: true, addressPending: true },
  { name: "Madame Meats", address: "Near Summit Avenue & Bowers Street", instagram: "madame_meats", comingSoon: true, addressPending: true },
  { name: "Baking Mama", address: "333 Palisade Avenue", instagram: "iambakingmama", comingSoon: true, hobokenWinner: true },
];
