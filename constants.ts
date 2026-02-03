import { BusinessInfo, MenuCategory, Review } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Arctic Roadrunner",
  address: "2477 Arctic Blvd",
  cityStateZip: "Anchorage, AK 99503",
  phone: "(907) 279-7311",
  yearsInBusiness: 11,
  status: "Open Now",
  website: "http://arcticroadrunnerak.localsearch.com"
};

export const MENU_DATA: MenuCategory[] = [
  {
    title: "Burgers",
    description: "Our famous Bigger, Better, Meaty Burgers. Fresh beef, grilled to perfection.",
    items: [
      {
        name: "All American",
        price: 4.35,
        popular: true,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        description: "The classic choice. A juicy patty with fresh lettuce, tomato, pickles, and our signature house sauce."
      },
      {
        name: "Alaskan Banquet",
        price: 5.25,
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
        description: "A feast for the hungry! Double beef, savory ham, and melted Swiss cheese on a toasted bun."
      },
      {
        name: "Arctic Cheese",
        price: 5.50,
        popular: true,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
        description: "Topped with premium melted American cheese and grilled onions."
      },
      {
        name: "Kodiak Spicy",
        price: 5.95,
        image: "https://images.unsplash.com/photo-1603064755736-2a486af90dc8?auto=format&fit=crop&w=800&q=80",
        description: "For those who like heat. Jalapenos, pepper jack cheese, and spicy dressing."
      }
    ]
  },
  {
    title: "Specialty Sandwiches",
    description: "Delicious alternatives to our famous burgers.",
    items: [
      {
        name: "Roast Beef",
        price: 7.50,
        image: "https://images.unsplash.com/photo-1619860860774-1e7e1732d438?auto=format&fit=crop&w=800&q=80",
        description: "Slow-roasted tender beef piled high. Served with au jus."
      },
      {
        name: "Barbeque Beef",
        price: 7.25,
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80",
        description: "Smothered in our rich, smoky house BBQ sauce and coleslaw."
      },
      {
        name: "Chicken Breast",
        price: 5.50,
        image: "https://images.unsplash.com/photo-1606754756283-ffc64c0c5919?auto=format&fit=crop&w=800&q=80",
        description: "Marinated chicken breast, grilled or crispy, with lettuce and mayo."
      }
    ]
  },
  {
    title: "Sides & Drinks",
    description: "Complete your meal with our crispy sides and hand-spun shakes.",
    items: [
      {
        name: "Onion Rings",
        price: 3.50,
        popular: true,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80",
        description: "Thick-cut, batter-dipped onion rings fried to golden perfection."
      },
      {
        name: "French Fries",
        price: 2.75,
        image: "https://images.unsplash.com/photo-1573080496987-a199f8cd75c5?auto=format&fit=crop&w=800&q=80",
        description: "Classic crinkle-cut fries, seasoned with sea salt."
      },
      {
        name: "Hand-Spun Shakes",
        price: 4.50,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
        description: "Creamy milkshakes in Vanilla, Chocolate, Strawberry, or Oreo."
      }
    ]
  }
];

export const DAILY_SPECIALS: MenuCategory = {
  title: "Daily Specials",
  description: "Limited time offerings from our chef.",
  items: [
    {
      name: "Roadrunner Mega Burger",
      price: 12.99,
      popular: true,
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
      description: "Triple beef patty, triple bacon, melted aged cheddar, and crispy onion strings with our signature ghost pepper aioli."
    },
    {
      name: "Smoky BBQ Rib Sandwich",
      price: 10.50,
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80",
      description: "Boneless pork ribs smothered in smoky applewood BBQ sauce on a toasted brioche bun."
    }
  ]
};

export const REVIEWS_DATA: Review[] = [
  {
    id: "r1",
    author: "Ruthy P.",
    date: "02/20/2014",
    rating: 1,
    title: "No star deserved",
    content: "I ordered through the drive thru here on arctic Blvd, and the chick was rude, and did not let me add a shake. she really sounded like she could care less.",
    helpfulCount: 0
  },
  {
    id: "r2",
    author: "Mike S.",
    date: "08/15/2023",
    rating: 5,
    title: "Best burgers in Anchorage!",
    content: "Been coming here for years. The Alaskan Banquet is unbeatable for the price. Love the old school vibe.",
    helpfulCount: 12
  },
  {
    id: "r3",
    author: "Sarah J.",
    date: "11/02/2023",
    rating: 4,
    title: "Solid lunch spot",
    content: "Good prices and quick service. The onion rings are a must-try alongside the Arctic Cheese burger.",
    helpfulCount: 3
  }
];

export const HOURS_DATA = [
  { day: "Mon - Fri", hours: "10:30 am - 8:00 pm" },
  { day: "Sat", hours: "11:00 am - 7:00 pm" },
  { day: "Sun", hours: "Closed" },
];