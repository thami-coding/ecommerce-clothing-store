import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  accessories,
  accessoriesImages,
  jacketImages,
  jackets,
  jacketsWomen,
  jeansPantImages,
  jeansPants,
  shirtImages,
  shirts,
  shirtsWomen,
  sneakerImages,
  sneakers,
  sneakersWomen,
  sneakerWomenImages,
  tshirtImages,
  tshirts,
  tshirtsWomen,
  tshirtWomenImages,
  womenAccesories,
  womenJacketsImages,
  womenPants,
  womenPantsImages,
  womenShirtsImages,
  womenAccesoriesImages,
} from "@/app/lib/placeholder-data";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const departmentData: Prisma.DepartmentCreateInput[] = [
  {
    name: "Women",
    slug: "women",
  },
  {
    name: "Men",
    slug: "men",
  },
  {
    name: "Kids",
    slug: "kids",
  },
  {
    name: "Sport",
    slug: "sport",
  },
];

const categoryData: Prisma.CategoryCreateInput[] = [
  {
    id: "819e29e3-c84e-41c6-830b-c9793ffbeb6a",
    name: "Accessories",
    slug: "accessories",
  },
  {
    id: "37b4ec38-b36e-4d13-8997-5988190ed822",
    name: "Hoodies & Jackets",
    slug: "hoodies-jackets",
  },
  {
    id: "79fab7e9-93bb-47fc-9731-51deed6e90d2",
    name: "Jeans & Pants",
    slug: "jeans-pants",
  },
  {
    id: "835dbb20-b412-42de-826a-f82f015728fd",
    name: "Shirts",
    slug: "shirts",
  },
  {
    id: "8ae06c2e-5a15-47dc-92ee-319f0ef15067",
    name: "T-shirts",
    slug: "t-shirts",
  },
  {
    id: "d10b2070-914a-4d58-bbd0-6bd363265557",
    name: "Sneakers",
    slug: "sneakers",
  },
];

const productData: Prisma.ProductCreateInput[] = [];

async function seedDepartment() {
  await prisma.department.createMany({ data: departmentData });
}

async function seedCategory() {
  await prisma.category.createMany({ data: categoryData });
}

async function seedProducts() {
  const products = [
    womenAccesories,
    accessories,
    jackets,
    jacketsWomen,
    jeansPants,
    womenPants,
    shirts,
    shirtsWomen,
    sneakers,
    sneakersWomen,
    tshirts,
    tshirtsWomen,
  ];

  for (const product of products) {
    await prisma.product.createMany({ data: product });
  }
}

async function seedImages() {
  const images = [
    tshirtImages,
    accessoriesImages,
    jacketImages,
    jeansPantImages,
    shirtImages,
    sneakerImages,
    sneakerWomenImages,
    womenJacketsImages,
    womenPantsImages,
    womenShirtsImages,
    tshirtWomenImages,
    womenAccesoriesImages,
  ];

  await prisma.image.createMany({ data: womenAccesoriesImages });
}

async function main() {
  // await seedDepartment()
  // await seedCategory();
  // await seedProducts();
  await seedImages();
}

main();
