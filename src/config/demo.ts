/**
 * The demo diary (2026-12-27): the one set of places, dishes, friends and
 * numbers every replica on the site draws from, so a dish has the same price,
 * ratings, type and photo wherever it appears. Everything here is invented:
 * the places are made-up names (checked against well-known restaurants on
 * 2026-12-27) on real Dehradun roads, the friends are first names only, and
 * the pages label it as sample data. No reviews, user counts or quotes.
 *
 * Photos are free-licence stock (Unsplash License, no credit required), cropped
 * and re-encoded; sources and licences are listed in docs/DEMO-PHOTOS.md, never
 * on the site. Each photo matches its dish name.
 *
 * The diary's story: you live near Rajpur Road. Pleat & Broth is your momo
 * place (four visits in November), Second Kettle your chai stop, Peepal Chhaon
 * Dhaba the weekend drive. Butterpaper Bakery came off Ronnie's diary and you
 * tried it in December. Fernhouse Café (Meera's) and Coconut Tiffin Room are
 * still on your Want to try list.
 */
import type { ImageMetadata } from 'astro';
import cinnamonRollImg from '../assets/demo/cinnamon-roll.jpg';
import coldCoffeeImg from '../assets/demo/cold-coffee.jpg';
import cuttingChaiImg from '../assets/demo/cutting-chai.jpg';
import dalMakhaniImg from '../assets/demo/dal-makhani.jpg';
import gingerLemonTeaImg from '../assets/demo/ginger-lemon-tea.jpg';
import jalebiImg from '../assets/demo/jalebi.jpg';
import jholMomoImg from '../assets/demo/jhol-momo.jpg';
import masalaDosaImg from '../assets/demo/masala-dosa.jpg';
import momosSteamerImg from '../assets/demo/momos-steamer.jpg';
import samosaImg from '../assets/demo/samosa.jpg';
import thukpaImg from '../assets/demo/thukpa.jpg';

export interface DemoPhoto {
  src: ImageMetadata;
  alt: string;
}

/** The app's dish types (Add dish "Type" row; Gallery's Type filter). */
export type DishType = 'food' | 'drink' | 'dessert';
export type Diet = 'veg' | 'nonVeg' | 'vegan';

export const dishTypeLabel: Record<DishType, string> = { food: 'Food', drink: 'Drink', dessert: 'Dessert' };
export const dietLabel: Record<Diet, string> = { veg: 'Veg', nonVeg: 'Non-veg', vegan: 'Vegan' };

export const photos = {
  jholMomo: { src: jholMomoImg, alt: 'Momos in a spiced tomato broth, topped with coriander' },
  steamedMomo: { src: momosSteamerImg, alt: 'Six steamed momos in a bamboo steamer' },
  thukpa: { src: thukpaImg, alt: 'A bowl of noodle soup with greens and red chilli broth' },
  gingerLemonTea: { src: gingerLemonTeaImg, alt: 'Ginger lemon tea in a glass cup, with fresh ginger and lemon' },
  cuttingChai: { src: cuttingChaiImg, alt: 'A small glass of milky chai on a wooden table' },
  samosa: { src: samosaImg, alt: 'Two samosas in paper beside a glass of chai' },
  dalMakhani: { src: dalMakhaniImg, alt: 'Dal makhani in a black pot with a swirl of cream and butter' },
  jalebi: { src: jalebiImg, alt: 'Golden jalebi topped with rose petals and pistachio' },
  cinnamonRoll: { src: cinnamonRollImg, alt: 'An iced cinnamon roll on a wooden board' },
  coldCoffee: { src: coldCoffeeImg, alt: 'Cold coffee with milk and ice in a tall glass' },
  masalaDosa: { src: masalaDosaImg, alt: 'A rolled masala dosa with sambar and chutneys on a plate' },
} satisfies Record<string, DemoPhoto>;

export type PlaceId = 'pleat' | 'kettle' | 'peepal' | 'butterpaper' | 'fernhouse' | 'coconut';

export interface DemoPlace {
  name: string;
  /** The app's place categories. */
  category: 'Restaurant' | 'Café' | 'Dhaba' | 'Bakery';
  area: string;
  city: 'Dehradun';
  /** From "you" (near Rajpur Road); one value everywhere. */
  distance: string;
  hours?: string;
  /** Your visits; 0 = only on your Want to try list. */
  visits: number;
  /** The place's photo (a dish from it). */
  photo: DemoPhoto;
}

export const places: Record<PlaceId, DemoPlace> = {
  pleat: {
    name: 'Pleat & Broth',
    category: 'Restaurant',
    area: 'Rajpur Road',
    city: 'Dehradun',
    distance: '1.2 km',
    hours: 'Open · closes 10 pm',
    visits: 4,
    photo: photos.jholMomo,
  },
  kettle: {
    name: 'Second Kettle',
    category: 'Café',
    area: 'Paltan Bazaar',
    city: 'Dehradun',
    distance: '650 m',
    hours: 'Open · closes 9 pm',
    visits: 3,
    photo: photos.cuttingChai,
  },
  peepal: {
    name: 'Peepal Chhaon Dhaba',
    category: 'Dhaba',
    area: 'Sahastradhara Road',
    city: 'Dehradun',
    distance: '3.4 km',
    visits: 2,
    photo: photos.dalMakhani,
  },
  butterpaper: {
    name: 'Butterpaper Bakery',
    category: 'Bakery',
    area: 'Astley Hall',
    city: 'Dehradun',
    distance: '800 m',
    hours: 'Open · closes 9 pm',
    visits: 1,
    photo: photos.cinnamonRoll,
  },
  fernhouse: {
    name: 'Fernhouse Café',
    category: 'Café',
    area: 'Jakhan',
    city: 'Dehradun',
    distance: '2.6 km',
    hours: 'Open · closes 11 pm',
    visits: 0,
    photo: photos.coldCoffee,
  },
  coconut: {
    name: 'Coconut Tiffin Room',
    category: 'Restaurant',
    area: 'Dalanwala',
    city: 'Dehradun',
    distance: '2.1 km',
    hours: 'Open · closes 10:30 pm',
    visits: 0,
    photo: photos.masalaDosa,
  },
};

export type DishId =
  | 'jholMomo'
  | 'steamedMomo'
  | 'thukpa'
  | 'gingerLemonTea'
  | 'cuttingChai'
  | 'samosa'
  | 'dalMakhani'
  | 'jalebi'
  | 'cinnamonRoll';

export interface DemoDish {
  name: string;
  place: PlaceId;
  type: DishType;
  diet: Diet;
  /** Out of 5. */
  taste: number;
  value: number;
  /** In rupees. */
  price: number;
  mustTry?: boolean;
  photo: DemoPhoto;
}

/** Your own dishes. */
export const dishes: Record<DishId, DemoDish> = {
  jholMomo: {
    name: 'Jhol momo',
    place: 'pleat',
    type: 'food',
    diet: 'nonVeg',
    taste: 5,
    value: 4,
    price: 180,
    mustTry: true,
    photo: photos.jholMomo,
  },
  steamedMomo: {
    name: 'Veg steamed momo',
    place: 'pleat',
    type: 'food',
    diet: 'veg',
    taste: 4,
    value: 5,
    price: 140,
    photo: photos.steamedMomo,
  },
  thukpa: {
    name: 'Thukpa',
    place: 'pleat',
    type: 'food',
    diet: 'nonVeg',
    taste: 4,
    value: 4,
    price: 220,
    photo: photos.thukpa,
  },
  gingerLemonTea: {
    name: 'Ginger lemon tea',
    place: 'pleat',
    type: 'drink',
    diet: 'veg',
    taste: 4,
    value: 5,
    price: 80,
    photo: photos.gingerLemonTea,
  },
  cuttingChai: {
    name: 'Cutting chai',
    place: 'kettle',
    type: 'drink',
    diet: 'veg',
    taste: 5,
    value: 5,
    price: 40,
    photo: photos.cuttingChai,
  },
  samosa: {
    name: 'Samosa',
    place: 'kettle',
    type: 'food',
    diet: 'veg',
    taste: 4,
    value: 5,
    price: 30,
    photo: photos.samosa,
  },
  dalMakhani: {
    name: 'Dal makhani',
    place: 'peepal',
    type: 'food',
    diet: 'veg',
    taste: 5,
    value: 4,
    price: 260,
    photo: photos.dalMakhani,
  },
  jalebi: {
    name: 'Jalebi',
    place: 'peepal',
    type: 'dessert',
    diet: 'veg',
    taste: 5,
    value: 5,
    price: 60,
    photo: photos.jalebi,
  },
  cinnamonRoll: {
    name: 'Cinnamon roll',
    place: 'butterpaper',
    type: 'dessert',
    diet: 'veg',
    taste: 5,
    value: 4,
    price: 140,
    mustTry: true,
    photo: photos.cinnamonRoll,
  },
};

/** "₹2,860" (Indian digit grouping). */
export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** "Restaurant · 1.2 km", as the app's place rows print it. */
export const placeMeta = (id: PlaceId) => `${places[id].category} · ${places[id].distance}`;

/** A visit receipt's dish lines. */
export const receiptDishes = (ids: DishId[]) =>
  ids.map((id) => {
    const d = dishes[id];
    return { name: d.name, rating: d.taste, value: d.value, price: rupees(d.price), mustTry: d.mustTry };
  });

/** The visits that have receipts on the site. */
export const visits = {
  pleatNov: {
    place: 'pleat' as PlaceId,
    date: '12 Nov 2026',
    dishes: ['jholMomo', 'thukpa', 'gingerLemonTea'] as DishId[],
    notes: 'Ask for the spicy chutney.',
    overall: 5,
  },
  kettleNov: {
    place: 'kettle' as PlaceId,
    date: '14 Nov 2026',
    dishes: ['cuttingChai'] as DishId[],
    overall: 5,
  },
};

export const visitTotal = (ids: DishId[]) => rupees(ids.reduce((sum, id) => sum + dishes[id].price, 0));

/** Friends who share their diary (first names only, invented). */
export const friends = {
  ronnie: { name: 'Ronnie', tone: 'green' as const },
  meera: { name: 'Meera', tone: 'mustard' as const },
};

/** The Try out Today picks, in order (/today and the home hero). */
export const todayPicks = [
  {
    name: places.pleat.name,
    area: `${places.pleat.area}, ${places.pleat.city}`,
    category: places.pleat.category,
    mustTry: 'Your must-try',
    dish: { name: dishes.jholMomo.name, rating: dishes.jholMomo.taste },
    distance: places.pleat.distance,
    hours: places.pleat.hours,
    photo: places.pleat.photo,
    hot: true,
  },
  {
    name: places.coconut.name,
    area: `${places.coconut.area}, ${places.coconut.city}`,
    category: places.coconut.category,
    distance: places.coconut.distance,
    hours: places.coconut.hours,
    photo: places.coconut.photo,
  },
  {
    name: places.fernhouse.name,
    area: `${places.fernhouse.area}, ${places.fernhouse.city}`,
    category: places.fernhouse.category,
    mustTry: `${friends.meera.name}’s must-try`,
    dish: { name: 'Cold coffee', rating: 5 },
    distance: places.fernhouse.distance,
    hours: places.fernhouse.hours,
    photo: places.fernhouse.photo,
  },
];

/** The owner's first name on the Digested receipt (the app's own sample uses it). */
export const owner = 'Alex';

/**
 * November 2026, the month Digested and the taste report sample describe.
 * One set of numbers for both: 6 places (4 the month before), 14 dishes,
 * 3 new places, 9 of the dishes spicy.
 */
export const november = {
  label: 'November',
  long: 'November 2026',
  short: 'NOV 2026',
  places: 6,
  placesBefore: 4,
  dishes: 14,
  dishesBefore: 9,
  newPlaces: 3,
  newPlacesBefore: 2,
  avgRating: 4.3,
  spend: 2860,
  spendBefore: 3200,
  style: 'Spice Chaser',
  spicyDishes: 9,
  /** The three most-had dishes, for the Digested receipt. */
  mostHad: ['jholMomo', 'cuttingChai', 'dalMakhani'] as DishId[],
  bestBite: 'jholMomo' as DishId,
  mostReturned: 'pleat' as PlaceId,
  /** This week's dare: on your list since August. */
  dare: 'coconut' as PlaceId,
  dareSince: 'August',
};
