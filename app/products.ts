export const kurtiSizes = [
  { label: "S", bust: 38 },
  { label: "M", bust: 40 },
  { label: "L", bust: 42 },
  { label: "XL", bust: 44 },
  { label: "XXL", bust: 46 },
] as const;
export type KurtiSize = (typeof kurtiSizes)[number]["label"];
export type ProductVariant = {
  name: string;
  images: string[];
  sizes?: KurtiSize[];
};

export type Product = {
  id: number;
  name: string;
  category: "Sarees" | "Short Kurtis" | "Suits";
  price: number;
  oldPrice: number;
  image: string;
  tag: string;
  description: string;
  variants?: ProductVariant[];
  images?: string[];
  customDescription?: boolean;
  sareeType?: "Maheswari Silk";
};

export const products: Product[] = [
  { id: 1, name: "Dark Green Floral Stripe Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-01.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 01." },
  { id: 2, name: "Black Floral Border Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-02.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 02." },
  { id: 3, name: "White & Maroon Abstract Grid Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-03.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 03." },
  { id: 4, name: "Fuchsia Pink Wave Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-04.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 04." },
  { id: 5, name: "Pink & White Geometric Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-05.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 05." },
  { id: 6, name: "Emerald Green Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-06.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 06." },
  { id: 7, name: "Maroon & Black Checkered Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-07.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 07." },
  { id: 8, name: "Green & Black Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-08.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 08." },
  { id: 9, name: "White & Green Floral Vine Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-09.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 09." },
  { id: 10, name: "Blue & Pink Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-10.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 10." },
  { id: 11, name: "Black & White Floral Buti Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-11.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 11." },
  { id: 12, name: "Black & Rust Paisley Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-12.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 12." },
  { id: 13, name: "White & Pink Floral Vine Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-13.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 13." },
  { id: 14, name: "Black & White Leaf Vine Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-14.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 14." },
  { id: 15, name: "Black Geometric Paisley Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-15.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 15." },
  { id: 16, name: "Purple Paisley Buti Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-16.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 16." },
  { id: 17, name: "Mustard Yellow & Black Grid Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-17.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 17." },
  { id: 18, name: "Royal Blue & Beige Checkered Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-18.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 18." },
  { id: 19, name: "Black & Fuchsia Paisley Border Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-19.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 19." },
  { id: 20, name: "Bottle Green Leaf Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-20.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 20." },
  { id: 21, name: "Sky Blue & White Geometric Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-21.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 21." },
  { id: 22, name: "Maroon & Orange Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-22.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 22." },
  { id: 23, name: "Black & Purple Tree Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-23.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 23." },
  { id: 24, name: "Wine Maroon Leaf Buti Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-24.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 24." },
  { id: 25, name: "Orange & White Geometric Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-25.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 25." },
  { id: 26, name: "White & Navy Abstract Grid Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-26.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 26." },
  { id: 27, name: "Maroon & Sky Blue Star Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-27.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 27." },
  { id: 28, name: "Red & White Geometric Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-28.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 28." },
  { id: 29, name: "Black & Red Tree Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-29.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 29." },
  { id: 30, name: "Mustard & Black Chevron Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-30.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 30." },
  { id: 31, name: "Black & Indigo Tree Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-31.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 31." },
  { id: 32, name: "White, Green & Blue Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-32.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 32." },
  { id: 33, name: "Pink & Blue Checkered Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-33.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 33." },
  { id: 34, name: "White & Brown Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-34.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 34." },
  { id: 35, name: "Brown & Mustard Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-35.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 35." },
  { id: 36, name: "Charcoal Grey Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-36.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 36." },
  { id: 37, name: "Turquoise Blue & Purple Botanical Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-37.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 37." },
  { id: 38, name: "Magenta Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-38.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 38." },
  { id: 39, name: "Red & Orange Paisley Border Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-39.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 39." },
  { id: 40, name: "Black & White Paisley Border Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-40.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 40." },
  { id: 41, name: "Rust Red & White Paisley Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-41.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 41." },
  { id: 42, name: "Maroon & Orange Chevron Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-42.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 42." },
  { id: 43, name: "Black & White Spiral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-43.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 43." },
  { id: 44, name: "Black & White Leaf Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-44.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 44." },
  { id: 45, name: "Black & White Grid Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-45.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 45." },
  { id: 46, name: "Orange & White Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-46.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 46." },
  { id: 47, name: "Green & White Geometric Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-47.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 47." },
  { id: 48, name: "Chocolate Brown & Blue Spiral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-48.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 48." },
  { id: 49, name: "Purple & Sky Blue Botanical Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-49.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 49." },
  { id: 50, name: "Taupe Brown Bicycle Motif Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-50.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 50." },
  { id: 51, name: "Black & Maroon Paisley Border Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-51.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 51." },
  { id: 52, name: "Purple & Pink Floral Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-52.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 52." },
  { id: 53, name: "Sea Green Leaf Buti Hand Printed Saree", category: "Sarees", price: 599, oldPrice: 999, image: "/sarees/saree-53.jpeg", tag: "Under ₹599", description: "RD Handicrafts saree design 53." },

  {
    "id": 54,
    "name": "Pink & Red Floral Bagru Hand Block Printed Short Jacket",
    "category": "Short Kurtis",
    "price": 799,
    "oldPrice": 1199,
    "image": "/kurtis/kurti-10.jpeg",
    "tag": "Winter Special",
    "description": "Traditional Bagru hand block printed short jacket with two layers and two pockets. Crafted in premium 60×60 cotton cambric with a cotton flex lining (asthar).",
    "variants": [
      {
        "name": "Pink & Orange Floral",
        "images": [
          "/kurtis/kurti-10.jpeg",
          "/kurtis/kurti-02.jpeg",
          "/kurtis/kurti-01.jpeg",
          "/kurtis/kurti-03.jpeg",
          "/kurtis/kurti-04.jpeg"
        ]
      },
      {
        "name": "Red & Cream Floral Buti",
        "images": [
          "/kurtis/kurti-05.jpeg",
          "/kurtis/kurti-08.jpeg",
          "/kurtis/kurti-06.jpeg",
          "/kurtis/kurti-07.jpeg",
          "/kurtis/kurti-09.jpeg"
        ]
      }
    ]
  },
  {
    "id": 55,
    "name": "Blue Floral & Geometric Bagru Hand Block Printed Short Jacket",
    "category": "Short Kurtis",
    "price": 799,
    "oldPrice": 1199,
    "image": "/kurtis/kurti-11.jpeg",
    "tag": "Winter Special",
    "description": "Traditional Bagru hand block printed short jacket with two layers and two pockets. Crafted in premium 60×60 cotton cambric with a cotton flex lining (asthar).",
    "variants": [
      {
        "name": "Navy Blue & Yellow Floral",
        "images": [
          "/kurtis/kurti-11.jpeg",
          "/kurtis/kurti-12.jpeg",
          "/kurtis/kurti-13.jpeg",
          "/kurtis/kurti-14.jpeg",
          "/kurtis/kurti-15.jpeg"
        ],
        "sizes": [
          "S",
          "M"
        ]
      },
      {
        "name": "Indigo Blue & White Geometric",
        "images": [
          "/kurtis/kurti-16.jpeg",
          "/kurtis/kurti-18.jpeg",
          "/kurtis/kurti-17.jpeg",
          "/kurtis/kurti-19.jpeg",
          "/kurtis/kurti-22.jpeg"
        ],
        "sizes": [
          "S",
          "M",
          "L"
        ]
      },
      {
        "name": "Blue & Pink Floral",
        "images": [
          "/kurtis/kurti-20.jpeg",
          "/kurtis/kurti-21.jpeg"
        ],
        "sizes": [
          "L",
          "XL",
          "XXL"
        ]
      }
    ]
  },

  {"id":56,"name":"Lavender Blue Floral Buti Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-01.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":57,"name":"Mint Green Leaf Motif Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-02.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":58,"name":"Dusty Pink Floral Vine Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-03.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":59,"name":"Ivory & Blue Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-04.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":60,"name":"Olive Yellow & Teal Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-05.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":61,"name":"Powder Blue Floral Vine Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-06.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":62,"name":"Mauve & Burgundy Floral Buti Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-07.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":63,"name":"Rose Pink Floral Bud Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-08.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":64,"name":"Ivory & Navy Botanical Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-09.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":65,"name":"Sage Green & Plum Floral Stripe Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-10.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":66,"name":"Olive Green & Rose Paisley Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-11.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":67,"name":"Mustard Yellow & Green Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-12.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":68,"name":"Charcoal Grey Mini Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-13.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":69,"name":"Teal Green & Ivory Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-14.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":70,"name":"Periwinkle Blue Botanical Medallion Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-15.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":71,"name":"Fuchsia & Navy Abstract Stripe Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-16.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":72,"name":"Navy Blue & Mustard Abstract Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-17.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":73,"name":"Fuchsia & Navy Abstract Cloud Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-18.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":74,"name":"Magenta Multicolour Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-19.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":75,"name":"Brown & Navy Abstract Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-20.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":76,"name":"Rust & Navy Abstract Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-21.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":77,"name":"Brick Red Fan Motif Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-22.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":78,"name":"Mustard Yellow & Burgundy Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-23.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":79,"name":"Wine Maroon Paisley Buti Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-24.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":80,"name":"Deep Rose Floral Buti Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-25.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":81,"name":"Lavender Mini Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-26.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":82,"name":"Indigo Blue Leaf Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-27.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":83,"name":"Dusty Rose Scroll Motif Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-28.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":84,"name":"Royal Purple Multicolour Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-29.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":85,"name":"Black & Blue Floral Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-30.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":86,"name":"Royal Blue Leaf & Vine Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-31.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},
  {"id":87,"name":"Plum Floral Vine Hand Block Printed Linen Suit Set","category":"Suits","price":1199,"oldPrice":1699,"image":"/suits/suit-32.jpeg","tag":"Linen Suit","description":"Hand block printed linen suit set with a linen-cotton dupatta. Includes 2.5 metres of linen-cotton top fabric, 2.5 metres of cotton bottom fabric and 2.5 metres of linen-cotton dupatta."},

  {"id":88,"name":"Deep Burgundy Floral Buti Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-01.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":89,"name":"Beige & Chocolate Brown Floral Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-02.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":90,"name":"Slate Navy Floral Medallion Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-03.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":91,"name":"Rose Pink & Maroon Floral Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-04.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":92,"name":"Taupe & Chocolate Botanical Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-05.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":93,"name":"Dusty Rose & Olive Heritage Arch Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-06.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":94,"name":"Ivory & Mauve Paisley Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-07.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":95,"name":"Black & Antique Gold Chevron Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-08.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":96,"name":"Sage Green & Antique Gold Floral Arch Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-09.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":97,"name":"Sea Green & Coral Floral Vase Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-10.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":98,"name":"Deep Teal & Plum Medallion Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-11.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":99,"name":"Ochre Gold & Maroon Floral Stripe Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-12.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":100,"name":"Navy Blue Geometric Floral Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-13.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":101,"name":"Bronze Brown & Crimson Heritage Arch Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-14.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":102,"name":"Olive Green & Teal Circular Motif Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-15.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":103,"name":"Charcoal Teal & Plum Geometric Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-16.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":104,"name":"Turquoise Teal Floral Stripe Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-17.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":105,"name":"Sea Green & Teal Lotus Motif Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-18.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":106,"name":"Midnight Blue & Plum Floral Medallion Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-19.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
  {"id":107,"name":"Plum & Olive Elephant Motif Hand Block Printed Maheswari Silk Saree","category":"Sarees","sareeType":"Maheswari Silk","price":2499,"oldPrice":3199,"image":"/silk-sarees/silk-20.jpeg","tag":"New Arrival","description":"New arrival: pure hand block printed Maheswari silk saree with blouse. Quality: silk by silk. Size: 6.5 metres including blouse. Approximate weight: 470 grams. Fixed price ₹2,499 with free delivery."},
];

