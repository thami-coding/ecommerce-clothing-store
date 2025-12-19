import { PrismaClient, Prisma } from "../app/generated/prisma";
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
} from "@/app/lib/placeholder-data";
const prisma = new PrismaClient();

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
    name: "Accessories",
    slug: "accessories",
  },
  {
    name: "Hoodies & Jackets",
    slug: "hoodies-jackets",
  },
  {
    name: "Jeans & Pants",
    slug: "jeans-pants",
  },
  {
    name: "Shirts",
    slug: "shirts",
  },
  {
    name: "T-shirts",
    slug: "t-shirts",
  },
  {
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
    accessoriesImages,
    jacketImages,
    jeansPantImages,
    shirtImages,
    sneakerImages,
    sneakerWomenImages,
    tshirtImages,
    womenJacketsImages,
    womenPantsImages,
    womenShirtsImages,
  ];


  await prisma.image.createMany({ data: tshirtImages});
}

async function main() {
  // await seedProducts();
  await seedImages();
  // await seedDepartment()
  // await seedCategory();
}

main();
