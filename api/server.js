// src/app.ts
import express from "express";
import dotenv2 from "dotenv";
import cors from "cors";
import path3 from "path";
import cookieParser from "cookie-parser";

// src/routes/index.ts
import { Router as Router9 } from "express";

// src/module/auth/auth.routes.ts
import { Router } from "express";

// src/utils/catchAsync.ts
var catchAsync = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res);
    } catch (error) {
      next(error);
    }
  };
};
var catchAsync_default = catchAsync;

// src/module/auth/auth.controller.ts
import bcrypt2 from "bcryptjs";

// src/module/auth/auth.service.ts
import bcrypt from "bcryptjs";

// src/lib/prisma.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

// generated/prisma/client.ts
import * as path from "path";
import { fileURLToPath } from "url";

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.10.0",
  "engineVersion": "0edf323efd1d98336f3f0a68684b56f689b900d3",
  "activeProvider": "postgresql",
  "inlineSchema": 'model Cart {\n  id        String  @id @default(uuid())\n  userId    String?\n  user      User?   @relation(fields: [userId], references: [id])\n  productId String\n  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)\n  quantity  Int     @default(1)\n  colorId   String\n  color     Color   @relation(fields: [colorId], references: [id], onDelete: Cascade)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([userId], name: "idx_cart_user_id")\n  @@index([productId], name: "idx_cart_product_id")\n  @@index([colorId], name: "idx_cart_color_id")\n  @@map("carts")\n}\n\nmodel Order {\n  id          String      @id @default(cuid())\n  orderCode   String      @unique\n  userId      String?\n  user        User?       @relation(fields: [userId], references: [id])\n  totalAmount Decimal     @db.Decimal(10, 2)\n  name        String\n  phone       String\n  address     String\n  note        String?\n  status      OrderStatus @default(PENDING)\n\n  orderItems OrderItem[]\n  createdAt  DateTime    @default(now())\n  updatedAt  DateTime    @updatedAt\n\n  @@index([userId], name: "idx_order_user_id")\n  @@map("orders")\n}\n\nenum OrderStatus {\n  PENDING\n  CONFIRMED\n  SHIPPED\n  DELIVERED\n  CANCELLED\n}\n\nmodel OrderItem {\n  id           String  @id @default(cuid())\n  orderId      String\n  order        Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  productId    String\n  product      Product @relation(fields: [productId], references: [id])\n  productSku   String\n  productTitle String\n  price        Decimal @db.Decimal(10, 2)\n  quantity     Int     @default(1)\n  colorId      String\n  color        Color   @relation(fields: [colorId], references: [id], onDelete: Cascade)\n\n  @@index([orderId], name: "idx_order_item_order_id")\n  @@index([productId], name: "idx_order_item_product_id")\n  @@map("order_items")\n}\n\nmodel Brand {\n  name String @id\n\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  products  Product[]\n\n  @@map("brands")\n}\n\nmodel Offer {\n  name           String    @id\n  expirationDate DateTime\n  createdAt      DateTime  @default(now())\n  updatedAt      DateTime  @updatedAt\n  products       Product[]\n\n  @@map("offers")\n}\n\nmodel Category {\n  name String @id\n\n  createdAt DateTime  @default(now())\n  updatedAt DateTime  @updatedAt\n  products  Product[]\n\n  @@map("categories")\n}\n\nmodel Color {\n  id         String      @id @default(cuid())\n  name       String\n  stock      Int         @default(0)\n  productId  String\n  product    Product     @relation(fields: [productId], references: [id], onDelete: Cascade)\n  carts      Cart[]\n  orderItems OrderItem[]\n\n  @@unique([name, productId], name: "unique_color_per_product")\n  @@index([productId], name: "idx_product_id")\n  @@map("colors")\n}\n\nmodel ProductImage {\n  id        String  @id @default(cuid())\n  url       String\n  productId String\n  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  @@index([productId], name: "idx_product_img_id")\n  @@map("product_images")\n}\n\nmodel Product {\n  id               String    @id @default(cuid())\n  sku              String    @unique\n  rating           Decimal?  @db.Decimal(1, 1)\n  title            String\n  description      String?\n  price            Decimal   @db.Decimal(10, 2)\n  discounted_price Decimal?  @db.Decimal(10, 2)\n  offer_name       String?\n  offer            Offer?    @relation(fields: [offer_name], references: [name])\n  brand_name       String?\n  brand            Brand?    @relation(fields: [brand_name], references: [name])\n  category_name    String?\n  category         Category? @relation(fields: [category_name], references: [name])\n\n  createdAt     DateTime       @default(now())\n  updatedAt     DateTime       @updatedAt\n  carts         Cart[]\n  colors        Color[]\n  orderItems    OrderItem[]\n  reviews       Review[]\n  productImages ProductImage[]\n\n  @@index([brand_name], name: "idx_brand_name")\n  @@index([category_name], name: "idx_category_name")\n  @@map("products")\n}\n\nmodel Review {\n  id        String  @id @default(cuid())\n  userId    String\n  user      User    @relation(fields: [userId], references: [id], onDelete: Cascade)\n  productId String\n  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)\n  rating    Int\n  message   String\n  feedback  String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([userId], name: "idx_review_user_id")\n  @@index([productId], name: "idx_review_product_id")\n  @@map("reviews")\n}\n\n// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nmodel User {\n  id       String  @id @default(uuid())\n  name     String\n  email    String? @unique\n  phone    String  @unique\n  password String\n  role     String  @default("USER")\n  image    String?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n  carts     Cart[]\n  orders    Order[]\n  reviews   Review[]\n\n  @@map("users")\n}\n\nenum UserRole {\n  USER\n  ADMIN\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"Cart":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"CartToUser"},{"name":"productId","kind":"scalar","type":"String"},{"name":"product","kind":"object","type":"Product","relationName":"CartToProduct"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"colorId","kind":"scalar","type":"String"},{"name":"color","kind":"object","type":"Color","relationName":"CartToColor"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"carts","schema":null},"Order":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderCode","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"OrderToUser"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"address","kind":"scalar","type":"String"},{"name":"note","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"OrderStatus"},{"name":"orderItems","kind":"object","type":"OrderItem","relationName":"OrderToOrderItem"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"orders","schema":null},"OrderItem":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"order","kind":"object","type":"Order","relationName":"OrderToOrderItem"},{"name":"productId","kind":"scalar","type":"String"},{"name":"product","kind":"object","type":"Product","relationName":"OrderItemToProduct"},{"name":"productSku","kind":"scalar","type":"String"},{"name":"productTitle","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"colorId","kind":"scalar","type":"String"},{"name":"color","kind":"object","type":"Color","relationName":"ColorToOrderItem"}],"dbName":"order_items","schema":null},"Brand":{"fields":[{"name":"name","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"products","kind":"object","type":"Product","relationName":"BrandToProduct"}],"dbName":"brands","schema":null},"Offer":{"fields":[{"name":"name","kind":"scalar","type":"String"},{"name":"expirationDate","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"products","kind":"object","type":"Product","relationName":"OfferToProduct"}],"dbName":"offers","schema":null},"Category":{"fields":[{"name":"name","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"products","kind":"object","type":"Product","relationName":"CategoryToProduct"}],"dbName":"categories","schema":null},"Color":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"stock","kind":"scalar","type":"Int"},{"name":"productId","kind":"scalar","type":"String"},{"name":"product","kind":"object","type":"Product","relationName":"ColorToProduct"},{"name":"carts","kind":"object","type":"Cart","relationName":"CartToColor"},{"name":"orderItems","kind":"object","type":"OrderItem","relationName":"ColorToOrderItem"}],"dbName":"colors","schema":null},"ProductImage":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"url","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"product","kind":"object","type":"Product","relationName":"ProductToProductImage"}],"dbName":"product_images","schema":null},"Product":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Decimal"},{"name":"title","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"discounted_price","kind":"scalar","type":"Decimal"},{"name":"offer_name","kind":"scalar","type":"String"},{"name":"offer","kind":"object","type":"Offer","relationName":"OfferToProduct"},{"name":"brand_name","kind":"scalar","type":"String"},{"name":"brand","kind":"object","type":"Brand","relationName":"BrandToProduct"},{"name":"category_name","kind":"scalar","type":"String"},{"name":"category","kind":"object","type":"Category","relationName":"CategoryToProduct"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"carts","kind":"object","type":"Cart","relationName":"CartToProduct"},{"name":"colors","kind":"object","type":"Color","relationName":"ColorToProduct"},{"name":"orderItems","kind":"object","type":"OrderItem","relationName":"OrderItemToProduct"},{"name":"reviews","kind":"object","type":"Review","relationName":"ProductToReview"},{"name":"productImages","kind":"object","type":"ProductImage","relationName":"ProductToProductImage"}],"dbName":"products","schema":null},"Review":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"ReviewToUser"},{"name":"productId","kind":"scalar","type":"String"},{"name":"product","kind":"object","type":"Product","relationName":"ProductToReview"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"message","kind":"scalar","type":"String"},{"name":"feedback","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"reviews","schema":null},"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"role","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"carts","kind":"object","type":"Cart","relationName":"CartToUser"},{"name":"orders","kind":"object","type":"Order","relationName":"OrderToUser"},{"name":"reviews","kind":"object","type":"Review","relationName":"ReviewToUser"}],"dbName":"users","schema":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","carts","user","order","products","_count","offer","brand","category","product","orderItems","colors","reviews","productImages","color","orders","Cart.findUnique","Cart.findUniqueOrThrow","Cart.findFirst","Cart.findFirstOrThrow","Cart.findMany","data","Cart.createOne","Cart.createMany","Cart.createManyAndReturn","Cart.updateOne","Cart.updateMany","Cart.updateManyAndReturn","create","update","Cart.upsertOne","Cart.deleteOne","Cart.deleteMany","having","_avg","_sum","_min","_max","Cart.groupBy","Cart.aggregate","Order.findUnique","Order.findUniqueOrThrow","Order.findFirst","Order.findFirstOrThrow","Order.findMany","Order.createOne","Order.createMany","Order.createManyAndReturn","Order.updateOne","Order.updateMany","Order.updateManyAndReturn","Order.upsertOne","Order.deleteOne","Order.deleteMany","Order.groupBy","Order.aggregate","OrderItem.findUnique","OrderItem.findUniqueOrThrow","OrderItem.findFirst","OrderItem.findFirstOrThrow","OrderItem.findMany","OrderItem.createOne","OrderItem.createMany","OrderItem.createManyAndReturn","OrderItem.updateOne","OrderItem.updateMany","OrderItem.updateManyAndReturn","OrderItem.upsertOne","OrderItem.deleteOne","OrderItem.deleteMany","OrderItem.groupBy","OrderItem.aggregate","Brand.findUnique","Brand.findUniqueOrThrow","Brand.findFirst","Brand.findFirstOrThrow","Brand.findMany","Brand.createOne","Brand.createMany","Brand.createManyAndReturn","Brand.updateOne","Brand.updateMany","Brand.updateManyAndReturn","Brand.upsertOne","Brand.deleteOne","Brand.deleteMany","Brand.groupBy","Brand.aggregate","Offer.findUnique","Offer.findUniqueOrThrow","Offer.findFirst","Offer.findFirstOrThrow","Offer.findMany","Offer.createOne","Offer.createMany","Offer.createManyAndReturn","Offer.updateOne","Offer.updateMany","Offer.updateManyAndReturn","Offer.upsertOne","Offer.deleteOne","Offer.deleteMany","Offer.groupBy","Offer.aggregate","Category.findUnique","Category.findUniqueOrThrow","Category.findFirst","Category.findFirstOrThrow","Category.findMany","Category.createOne","Category.createMany","Category.createManyAndReturn","Category.updateOne","Category.updateMany","Category.updateManyAndReturn","Category.upsertOne","Category.deleteOne","Category.deleteMany","Category.groupBy","Category.aggregate","Color.findUnique","Color.findUniqueOrThrow","Color.findFirst","Color.findFirstOrThrow","Color.findMany","Color.createOne","Color.createMany","Color.createManyAndReturn","Color.updateOne","Color.updateMany","Color.updateManyAndReturn","Color.upsertOne","Color.deleteOne","Color.deleteMany","Color.groupBy","Color.aggregate","ProductImage.findUnique","ProductImage.findUniqueOrThrow","ProductImage.findFirst","ProductImage.findFirstOrThrow","ProductImage.findMany","ProductImage.createOne","ProductImage.createMany","ProductImage.createManyAndReturn","ProductImage.updateOne","ProductImage.updateMany","ProductImage.updateManyAndReturn","ProductImage.upsertOne","ProductImage.deleteOne","ProductImage.deleteMany","ProductImage.groupBy","ProductImage.aggregate","Product.findUnique","Product.findUniqueOrThrow","Product.findFirst","Product.findFirstOrThrow","Product.findMany","Product.createOne","Product.createMany","Product.createManyAndReturn","Product.updateOne","Product.updateMany","Product.updateManyAndReturn","Product.upsertOne","Product.deleteOne","Product.deleteMany","Product.groupBy","Product.aggregate","Review.findUnique","Review.findUniqueOrThrow","Review.findFirst","Review.findFirstOrThrow","Review.findMany","Review.createOne","Review.createMany","Review.createManyAndReturn","Review.updateOne","Review.updateMany","Review.updateManyAndReturn","Review.upsertOne","Review.deleteOne","Review.deleteMany","Review.groupBy","Review.aggregate","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","User.upsertOne","User.deleteOne","User.deleteMany","User.groupBy","User.aggregate","AND","OR","NOT","id","name","email","phone","password","role","image","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","every","some","none","userId","productId","rating","message","feedback","sku","title","description","price","discounted_price","offer_name","brand_name","category_name","url","stock","expirationDate","orderId","productSku","productTitle","quantity","colorId","orderCode","totalAmount","address","note","OrderStatus","status","unique_color_per_product","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "5AVssAENBAAAgQMAIAsAAO0CACAQAAD-AgAgygEAAIIDADDLAQAABQAQzAEAAIIDADDNAQEAAAAB1AFAAM4CACHVAUAAzgIAIeQBAQDNAgAh5QEBAMwCACH3AQIA7wIAIfgBAQDMAgAhAQAAAAEAIA8DAADPAgAgDgAA0QIAIBEAANACACDKAQAAywIAMMsBAAADABDMAQAAywIAMM0BAQDMAgAhzgEBAMwCACHPAQEAzQIAIdABAQDMAgAh0QEBAMwCACHSAQEAzAIAIdMBAQDNAgAh1AFAAM4CACHVAUAAzgIAIQEAAAADACANBAAAgQMAIAsAAO0CACAQAAD-AgAgygEAAIIDADDLAQAABQAQzAEAAIIDADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzQIAIeUBAQDMAgAh9wECAO8CACH4AQEAzAIAIQQEAACIBQAgCwAAhwUAIBAAAJAFACDkAQAAgwMAIAMAAAAFACABAAAGADACAAABACAQBAAAgQMAIAwAAPMCACDKAQAA_wIAMMsBAAAIABDMAQAA_wIAMM0BAQDMAgAhzgEBAMwCACHQAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzQIAIfkBAQDMAgAh-gEQAPYCACH7AQEAzAIAIfwBAQDNAgAh_gEAAIAD_gEiBAQAAIgFACAMAACJBQAg5AEAAIMDACD8AQAAgwMAIBAEAACBAwAgDAAA8wIAIMoBAAD_AgAwywEAAAgAEMwBAAD_AgAwzQEBAAAAAc4BAQDMAgAh0AEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAM0CACH5AQEAAAAB-gEQAPYCACH7AQEAzAIAIfwBAQDNAgAh_gEAAIAD_gEiAwAAAAgAIAEAAAkAMAIAAAoAIAEAAAADACAOBQAA_QIAIAsAAO0CACAQAAD-AgAgygEAAPwCADDLAQAADQAQzAEAAPwCADDNAQEAzAIAIeUBAQDMAgAh7AEQAPYCACH0AQEAzAIAIfUBAQDMAgAh9gEBAMwCACH3AQIA7wIAIfgBAQDMAgAhAwUAAI8FACALAACHBQAgEAAAkAUAIA4FAAD9AgAgCwAA7QIAIBAAAP4CACDKAQAA_AIAMMsBAAANABDMAQAA_AIAMM0BAQAAAAHlAQEAzAIAIewBEAD2AgAh9AEBAMwCACH1AQEAzAIAIfYBAQDMAgAh9wECAO8CACH4AQEAzAIAIQMAAAANACABAAAOADACAAAPACAIBgAA4QIAIMoBAADjAgAwywEAABEAEMwBAADjAgAwzgEBAMwCACHUAUAAzgIAIdUBQADOAgAh8wFAAM4CACEBAAAAEQAgFwMAAM8CACAIAAD3AgAgCQAA-AIAIAoAAPkCACAMAADzAgAgDQAA-gIAIA4AANECACAPAAD7AgAgygEAAPQCADDLAQAAEwAQzAEAAPQCADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHmARAA9QIAIekBAQDMAgAh6gEBAMwCACHrAQEAzQIAIewBEAD2AgAh7QEQAPUCACHuAQEAzQIAIe8BAQDNAgAh8AEBAM0CACEOAwAAzwMAIAgAAIoFACAJAACLBQAgCgAAjAUAIAwAAIkFACANAACNBQAgDgAA0QMAIA8AAI4FACDmAQAAgwMAIOsBAACDAwAg7QEAAIMDACDuAQAAgwMAIO8BAACDAwAg8AEAAIMDACAXAwAAzwIAIAgAAPcCACAJAAD4AgAgCgAA-QIAIAwAAPMCACANAAD6AgAgDgAA0QIAIA8AAPsCACDKAQAA9AIAMMsBAAATABDMAQAA9AIAMM0BAQAAAAHUAUAAzgIAIdUBQADOAgAh5gEQAPUCACHpAQEAAAAB6gEBAMwCACHrAQEAzQIAIewBEAD2AgAh7QEQAPUCACHuAQEAzQIAIe8BAQDNAgAh8AEBAM0CACEDAAAAEwAgAQAAFAAwAgAAFQAgAQAAABMAIAcGAADhAgAgygEAAOUCADDLAQAAGAAQzAEAAOUCADDOAQEAzAIAIdQBQADOAgAh1QFAAM4CACEBAAAAGAAgAwAAABMAIAEAABQAMAIAABUAIAEAAAATACAHBgAA4QIAIMoBAADgAgAwywEAABwAEMwBAADgAgAwzgEBAMwCACHUAUAAzgIAIdUBQADOAgAhAQAAABwAIAMAAAATACABAAAUADACAAAVACABAAAAEwAgAwAAAAUAIAEAAAYAMAIAAAEAIAoDAADPAgAgCwAA7QIAIAwAAPMCACDKAQAA8gIAMMsBAAAhABDMAQAA8gIAMM0BAQDMAgAhzgEBAMwCACHlAQEAzAIAIfIBAgDvAgAhAwMAAM8DACALAACHBQAgDAAAiQUAIAsDAADPAgAgCwAA7QIAIAwAAPMCACDKAQAA8gIAMMsBAAAhABDMAQAA8gIAMM0BAQAAAAHOAQEAzAIAIeUBAQDMAgAh8gECAO8CACH_AQAA8QIAIAMAAAAhACABAAAiADACAAAjACADAAAABQAgAQAABgAwAgAAAQAgAwAAAA0AIAEAAA4AMAIAAA8AIAEAAAAFACABAAAADQAgAwAAAA0AIAEAAA4AMAIAAA8AIA0EAADwAgAgCwAA7QIAIMoBAADuAgAwywEAACoAEMwBAADuAgAwzQEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAMwCACHlAQEAzAIAIeYBAgDvAgAh5wEBAMwCACHoAQEAzQIAIQMEAACIBQAgCwAAhwUAIOgBAACDAwAgDQQAAPACACALAADtAgAgygEAAO4CADDLAQAAKgAQzAEAAO4CADDNAQEAAAAB1AFAAM4CACHVAUAAzgIAIeQBAQDMAgAh5QEBAMwCACHmAQIA7wIAIecBAQDMAgAh6AEBAM0CACEDAAAAKgAgAQAAKwAwAgAALAAgBwsAAO0CACDKAQAA7AIAMMsBAAAuABDMAQAA7AIAMM0BAQDMAgAh5QEBAMwCACHxAQEAzAIAIQELAACHBQAgBwsAAO0CACDKAQAA7AIAMMsBAAAuABDMAQAA7AIAMM0BAQAAAAHlAQEAzAIAIfEBAQDMAgAhAwAAAC4AIAEAAC8AMAIAADAAIAEAAAAFACABAAAAIQAgAQAAAA0AIAEAAAAqACABAAAALgAgAQAAAA0AIAMAAAAqACABAAArADACAAAsACABAAAABQAgAQAAAAgAIAEAAAAqACABAAAAAQAgAwAAAAUAIAEAAAYAMAIAAAEAIAMAAAAFACABAAAGADACAAABACADAAAABQAgAQAABgAwAgAAAQAgCgQAAKcEACALAADKAwAgEAAAywMAIM0BAQAAAAHUAUAAAAAB1QFAAAAAAeQBAQAAAAHlAQEAAAAB9wECAAAAAfgBAQAAAAEBFwAAQAAgB80BAQAAAAHUAUAAAAAB1QFAAAAAAeQBAQAAAAHlAQEAAAAB9wECAAAAAfgBAQAAAAEBFwAAQgAwARcAAEIAMAEAAAADACAKBAAApQQAIAsAAMcDACAQAADIAwAgzQEBAIcDACHUAUAAiQMAIdUBQACJAwAh5AEBAIgDACHlAQEAhwMAIfcBAgCXAwAh-AEBAIcDACECAAAAAQAgFwAARgAgB80BAQCHAwAh1AFAAIkDACHVAUAAiQMAIeQBAQCIAwAh5QEBAIcDACH3AQIAlwMAIfgBAQCHAwAhAgAAAAUAIBcAAEgAIAIAAAAFACAXAABIACABAAAAAwAgAwAAAAEAIB4AAEAAIB8AAEYAIAEAAAABACABAAAABQAgBgcAAIIFACAkAACDBQAgJQAAhgUAICYAAIUFACAnAACEBQAg5AEAAIMDACAKygEAAOsCADDLAQAAUAAQzAEAAOsCADDNAQEAwAIAIdQBQADCAgAh1QFAAMICACHkAQEAwQIAIeUBAQDAAgAh9wECANMCACH4AQEAwAIAIQMAAAAFACABAABPADAjAABQACADAAAABQAgAQAABgAwAgAAAQAgAQAAAAoAIAEAAAAKACADAAAACAAgAQAACQAwAgAACgAgAwAAAAgAIAEAAAkAMAIAAAoAIAMAAAAIACABAAAJADACAAAKACANBAAAgQUAIAwAALsDACDNAQEAAAABzgEBAAAAAdABAQAAAAHUAUAAAAAB1QFAAAAAAeQBAQAAAAH5AQEAAAAB-gEQAAAAAfsBAQAAAAH8AQEAAAAB_gEAAAD-AQIBFwAAWAAgC80BAQAAAAHOAQEAAAAB0AEBAAAAAdQBQAAAAAHVAUAAAAAB5AEBAAAAAfkBAQAAAAH6ARAAAAAB-wEBAAAAAfwBAQAAAAH-AQAAAP4BAgEXAABaADABFwAAWgAwAQAAAAMAIA0EAACABQAgDAAAqQMAIM0BAQCHAwAhzgEBAIcDACHQAQEAhwMAIdQBQACJAwAh1QFAAIkDACHkAQEAiAMAIfkBAQCHAwAh-gEQAKYDACH7AQEAhwMAIfwBAQCIAwAh_gEAAKcD_gEiAgAAAAoAIBcAAF4AIAvNAQEAhwMAIc4BAQCHAwAh0AEBAIcDACHUAUAAiQMAIdUBQACJAwAh5AEBAIgDACH5AQEAhwMAIfoBEACmAwAh-wEBAIcDACH8AQEAiAMAIf4BAACnA_4BIgIAAAAIACAXAABgACACAAAACAAgFwAAYAAgAQAAAAMAIAMAAAAKACAeAABYACAfAABeACABAAAACgAgAQAAAAgAIAcHAAD7BAAgJAAA_AQAICUAAP8EACAmAAD-BAAgJwAA_QQAIOQBAACDAwAg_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_AgAwzQEBAMACACHOAQEAwAIAIc8BAQDBAgAh0AEBAMACACHRAQEAwAIAIdIBAQDAAgAh0wEBAMECACHUAUAAwgIAIdUBQADCAgAhAwAAAAMAIAEAALsCADAjAAC8AgAgAwAAAAMAIAEAAKoCADACAACnAgAgDMoBAAC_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-gEQANgCACH7AQEAwAIAIfwBAQDBAgAh_gEAAOgC_gEiBwcAAMQCACAmAADqAgAgJwAA6gIAINYBAAAA_gEC1wEAAAD-AQjYAQAAAP4BCN0BAADpAv4BIgcHAADEAgAgJgAA6gIAICcAAOoCACDWAQAAAP4BAtcBAAAA_gEI2AEAAAD-AQjdAQAA6QL-ASIE1gEAAAD-AQLXAQAAAP4BCNgBAAAA_gEI3QEAAOoC_gEiCsoBAADrAgAwywEAAFAAEMwBAADrAgAwzQEBAMACACHUAUAAwgIAIdUBQADCAgAh5AEBAMECACHlAQEAwAIAIfcBAgDTAgAh-AEBAMACACEHCwAA7QIAIMoBAADsAgAwywEAAC4AEMwBAADsAgAwzQEBAMwCACHlAQEAzAIAIfEBAQDMAgAhGQMAAM8CACAIAAD3AgAgCQAA-AIAIAoAAPkCACAMAADzAgAgDQAA-gIAIA4AANECACAPAAD7AgAgygEAAPQCADDLAQAAEwAQzAEAAPQCADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHmARAA9QIAIekBAQDMAgAh6gEBAMwCACHrAQEAzQIAIewBEAD2AgAh7QEQAPUCACHuAQEAzQIAIe8BAQDNAgAh8AEBAM0CACGAAgAAEwAggQIAABMAIA0EAADwAgAgCwAA7QIAIMoBAADuAgAwywEAACoAEMwBAADuAgAwzQEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAMwCACHlAQEAzAIAIeYBAgDvAgAh5wEBAMwCACHoAQEAzQIAIQjWAQIAAAAB1wECAAAABNgBAgAAAATZAQIAAAAB2gECAAAAAdsBAgAAAAHcAQIAAAAB3QECAMQCACERAwAAzwIAIA4AANECACARAADQAgAgygEAAMsCADDLAQAAAwAQzAEAAMsCADDNAQEAzAIAIc4BAQDMAgAhzwEBAM0CACHQAQEAzAIAIdEBAQDMAgAh0gEBAMwCACHTAQEAzQIAIdQBQADOAgAh1QFAAM4CACGAAgAAAwAggQIAAAMAIALOAQEAAAAB5QEBAAAAAQoDAADPAgAgCwAA7QIAIAwAAPMCACDKAQAA8gIAMMsBAAAhABDMAQAA8gIAMM0BAQDMAgAhzgEBAMwCACHlAQEAzAIAIfIBAgDvAgAhA-EBAAANACDiAQAADQAg4wEAAA0AIBcDAADPAgAgCAAA9wIAIAkAAPgCACAKAAD5AgAgDAAA8wIAIA0AAPoCACAOAADRAgAgDwAA-wIAIMoBAAD0AgAwywEAABMAEMwBAAD0AgAwzQEBAMwCACHUAUAAzgIAIdUBQADOAgAh5gEQAPUCACHpAQEAzAIAIeoBAQDMAgAh6wEBAM0CACHsARAA9gIAIe0BEAD1AgAh7gEBAM0CACHvAQEAzQIAIfABAQDNAgAhCNYBEAAAAAHXARAAAAAF2AEQAAAABdkBEAAAAAHaARAAAAAB2wEQAAAAAdwBEAAAAAHdARAA3AIAIQjWARAAAAAB1wEQAAAABNgBEAAAAATZARAAAAAB2gEQAAAAAdsBEAAAAAHcARAAAAAB3QEQANoCACEKBgAA4QIAIMoBAADjAgAwywEAABEAEMwBAADjAgAwzgEBAMwCACHUAUAAzgIAIdUBQADOAgAh8wFAAM4CACGAAgAAEQAggQIAABEAIAkGAADhAgAgygEAAOUCADDLAQAAGAAQzAEAAOUCADDOAQEAzAIAIdQBQADOAgAh1QFAAM4CACGAAgAAGAAggQIAABgAIAkGAADhAgAgygEAAOACADDLAQAAHAAQzAEAAOACADDOAQEAzAIAIdQBQADOAgAh1QFAAM4CACGAAgAAHAAggQIAABwAIAPhAQAAIQAg4gEAACEAIOMBAAAhACAD4QEAAC4AIOIBAAAuACDjAQAALgAgDgUAAP0CACALAADtAgAgEAAA_gIAIMoBAAD8AgAwywEAAA0AEMwBAAD8AgAwzQEBAMwCACHlAQEAzAIAIewBEAD2AgAh9AEBAMwCACH1AQEAzAIAIfYBAQDMAgAh9wECAO8CACH4AQEAzAIAIRIEAACBAwAgDAAA8wIAIMoBAAD_AgAwywEAAAgAEMwBAAD_AgAwzQEBAMwCACHOAQEAzAIAIdABAQDMAgAh1AFAAM4CACHVAUAAzgIAIeQBAQDNAgAh-QEBAMwCACH6ARAA9gIAIfsBAQDMAgAh_AEBAM0CACH-AQAAgAP-ASKAAgAACAAggQIAAAgAIAwDAADPAgAgCwAA7QIAIAwAAPMCACDKAQAA8gIAMMsBAAAhABDMAQAA8gIAMM0BAQDMAgAhzgEBAMwCACHlAQEAzAIAIfIBAgDvAgAhgAIAACEAIIECAAAhACAQBAAAgQMAIAwAAPMCACDKAQAA_wIAMMsBAAAIABDMAQAA_wIAMM0BAQDMAgAhzgEBAMwCACHQAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzQIAIfkBAQDMAgAh-gEQAPYCACH7AQEAzAIAIfwBAQDNAgAh_gEAAIAD_gEiBNYBAAAA_gEC1wEAAAD-AQjYAQAAAP4BCN0BAADqAv4BIhEDAADPAgAgDgAA0QIAIBEAANACACDKAQAAywIAMMsBAAADABDMAQAAywIAMM0BAQDMAgAhzgEBAMwCACHPAQEAzQIAIdABAQDMAgAh0QEBAMwCACHSAQEAzAIAIdMBAQDNAgAh1AFAAM4CACHVAUAAzgIAIYACAAADACCBAgAAAwAgDQQAAIEDACALAADtAgAgEAAA_gIAIMoBAACCAwAwywEAAAUAEMwBAACCAwAwzQEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAM0CACHlAQEAzAIAIfcBAgDvAgAh-AEBAMwCACEAAAAAAYUCAQAAAAEBhQIBAAAAAQGFAkAAAAABCx4AALwDADAfAADBAwAwggIAAL0DADCDAgAAvgMAMIQCAAC_AwAghQIAAMADADCGAgAAwAMAMIcCAADAAwAwiAIAAMADADCJAgAAwgMAMIoCAADDAwAwCx4AAJwDADAfAAChAwAwggIAAJ0DADCDAgAAngMAMIQCAACfAwAghQIAAKADADCGAgAAoAMAMIcCAACgAwAwiAIAAKADADCJAgAAogMAMIoCAACjAwAwCx4AAI0DADAfAACSAwAwggIAAI4DADCDAgAAjwMAMIQCAACQAwAghQIAAJEDADCGAgAAkQMAMIcCAACRAwAwiAIAAJEDADCJAgAAkwMAMIoCAACUAwAwCAsAAJsDACDNAQEAAAAB1AFAAAAAAdUBQAAAAAHlAQEAAAAB5gECAAAAAecBAQAAAAHoAQEAAAABAgAAACwAIB4AAJoDACADAAAALAAgHgAAmgMAIB8AAJgDACABFwAA5AUAMA0EAADwAgAgCwAA7QIAIMoBAADuAgAwywEAACoAEMwBAADuAgAwzQEBAAAAAdQBQADOAgAh1QFAAM4CACHkAQEAzAIAIeUBAQDMAgAh5gECAO8CACHnAQEAzAIAIegBAQDNAgAhAgAAACwAIBcAAJgDACACAAAAlQMAIBcAAJYDACALygEAAJQDADDLAQAAlQMAEMwBAACUAwAwzQEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAMwCACHlAQEAzAIAIeYBAgDvAgAh5wEBAMwCACHoAQEAzQIAIQvKAQAAlAMAMMsBAACVAwAQzAEAAJQDADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzAIAIeUBAQDMAgAh5gECAO8CACHnAQEAzAIAIegBAQDNAgAhB80BAQCHAwAh1AFAAIkDACHVAUAAiQMAIeUBAQCHAwAh5gECAJcDACHnAQEAhwMAIegBAQCIAwAhBYUCAgAAAAGLAgIAAAABjAICAAAAAY0CAgAAAAGOAgIAAAABCAsAAJkDACDNAQEAhwMAIdQBQACJAwAh1QFAAIkDACHlAQEAhwMAIeYBAgCXAwAh5wEBAIcDACHoAQEAiAMAIQUeAADfBQAgHwAA4gUAIIICAADgBQAggwIAAOEFACCIAgAAFQAgCAsAAJsDACDNAQEAAAAB1AFAAAAAAdUBQAAAAAHlAQEAAAAB5gECAAAAAecBAQAAAAHoAQEAAAABAx4AAN8FACCCAgAA4AUAIIgCAAAVACALDAAAuwMAIM0BAQAAAAHOAQEAAAAB0AEBAAAAAdQBQAAAAAHVAUAAAAAB-QEBAAAAAfoBEAAAAAH7AQEAAAAB_AEBAAAAAf4BAAAA_gECAgAAAAoAIB4AALoDACADAAAACgAgHgAAugMAIB8AAKgDACABFwAA3gUAMBAEAACBAwAgDAAA8wIAIMoBAAD_AgAwywEAAAgAEMwBAAD_AgAwzQEBAAAAAc4BAQDMAgAh0AEBAMwCACHUAUAAzgIAIdUBQADOAgAh5AEBAM0CACH5AQEAAAAB-gEQAPYCACH7AQEAzAIAIfwBAQDNAgAh_gEAAIAD_gEiAgAAAAoAIBcAAKgDACACAAAApAMAIBcAAKUDACAOygEAAKMDADDLAQAApAMAEMwBAACjAwAwzQEBAMwCACHOAQEAzAIAIdABAQDMAgAh1AFAAM4CACHVAUAAzgIAIeQBAQDNAgAh-QEBAMwCACH6ARAA9gIAIfsBAQDMAgAh_AEBAM0CACH-AQAAgAP-ASIOygEAAKMDADDLAQAApAMAEMwBAACjAwAwzQEBAMwCACHOAQEAzAIAIdABAQDMAgAh1AFAAM4CACHVAUAAzgIAIeQBAQDNAgAh-QEBAMwCACH6ARAA9gIAIfsBAQDMAgAh_AEBAM0CACH-AQAAgAP-ASIKzQEBAIcDACHOAQEAhwMAIdABAQCHAwAh1AFAAIkDACHVAUAAiQMAIfkBAQCHAwAh-gEQAKYDACH7AQEAhwMAIfwBAQCIAwAh_gEAAKcD_gEiBYUCEAAAAAGLAhAAAAABjAIQAAAAAY0CEAAAAAGOAhAAAAABAYUCAAAA_gECCwwAAKkDACDNAQEAhwMAIc4BAQCHAwAh0AEBAIcDACHUAUAAiQMAIdUBQACJAwAh-QEBAIcDACH6ARAApgMAIfsBAQCHAwAh_AEBAIgDACH-AQAApwP-ASILHgAAqgMAMB8AAK8DADCCAgAAqwMAMIMCAACsAwAwhAIAAK0DACCFAgAArgMAMIYCAACuAwAwhwIAAK4DADCIAgAArgMAMIkCAACwAwAwigIAALEDADAJCwAAuAMAIBAAALkDACDNAQEAAAAB5QEBAAAAAewBEAAAAAH1AQEAAAAB9gEBAAAAAfcBAgAAAAH4AQEAAAABAgAAAA8AIB4AALcDACADAAAADwAgHgAAtwMAIB8AALQDACABFwAA3QUAMA4FAAD9AgAgCwAA7QIAIBAAAP4CACDKAQAA_AIAMMsBAAANABDMAQAA_AIAMM0BAQAAAAHlAQEAzAIAIewBEAD2AgAh9AEBAMwCACH1AQEAzAIAIfYBAQDMAgAh9wECAO8CACH4AQEAzAIAIQIAAAAPACAXAAC0AwAgAgAAALIDACAXAACzAwAgC8oBAACxAwAwywEAALIDABDMAQAAsQMAMM0BAQDMAgAh5QEBAMwCACHsARAA9gIAIfQBAQDMAgAh9QEBAMwCACH2AQEAzAIAIfcBAgDvAgAh-AEBAMwCACELygEAALEDADDLAQAAsgMAEMwBAACxAwAwzQEBAMwCACHlAQEAzAIAIewBEAD2AgAh9AEBAMwCACH1AQEAzAIAIfYBAQDMAgAh9wECAO8CACH4AQEAzAIAIQfNAQEAhwMAIeUBAQCHAwAh7AEQAKYDACH1AQEAhwMAIfYBAQCHAwAh9wECAJcDACH4AQEAhwMAIQkLAAC1AwAgEAAAtgMAIM0BAQCHAwAh5QEBAIcDACHsARAApgMAIfUBAQCHAwAh9gEBAIcDACH3AQIAlwMAIfgBAQCHAwAhBR4AANUFACAfAADbBQAgggIAANYFACCDAgAA2gUAIIgCAAAVACAFHgAA0wUAIB8AANgFACCCAgAA1AUAIIMCAADXBQAgiAIAACMAIAkLAAC4AwAgEAAAuQMAIM0BAQAAAAHlAQEAAAAB7AEQAAAAAfUBAQAAAAH2AQEAAAAB9wECAAAAAfgBAQAAAAEDHgAA1QUAIIICAADWBQAgiAIAABUAIAMeAADTBQAgggIAANQFACCIAgAAIwAgCwwAALsDACDNAQEAAAABzgEBAAAAAdABAQAAAAHUAUAAAAAB1QFAAAAAAfkBAQAAAAH6ARAAAAAB-wEBAAAAAfwBAQAAAAH-AQAAAP4BAgQeAACqAwAwggIAAKsDADCEAgAArQMAIIgCAACuAwAwCAsAAMoDACAQAADLAwAgzQEBAAAAAdQBQAAAAAHVAUAAAAAB5QEBAAAAAfcBAgAAAAH4AQEAAAABAgAAAAEAIB4AAMkDACADAAAAAQAgHgAAyQMAIB8AAMYDACABFwAA0gUAMA0EAACBAwAgCwAA7QIAIBAAAP4CACDKAQAAggMAMMsBAAAFABDMAQAAggMAMM0BAQAAAAHUAUAAzgIAIdUBQADOAgAh5AEBAM0CACHlAQEAzAIAIfcBAgDvAgAh-AEBAMwCACECAAAAAQAgFwAAxgMAIAIAAADEAwAgFwAAxQMAIArKAQAAwwMAMMsBAADEAwAQzAEAAMMDADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzQIAIeUBAQDMAgAh9wECAO8CACH4AQEAzAIAIQrKAQAAwwMAMMsBAADEAwAQzAEAAMMDADDNAQEAzAIAIdQBQADOAgAh1QFAAM4CACHkAQEAzQIAIeUBAQDMAgAh9wECAO8CACH4AQEAzAIAIQbNAQEAhwMAIdQBQACJAwAh1QFAAIkDACHlAQEAhwMAIfcBAgCXAwAh-AEBAIcDACEICwAAxwMAIBAAAMgDACDNAQEAhwMAIdQBQACJAwAh1QFAAIkDACHlAQEAhwMAIfcBAgCXAwAh-AEBAIcDACEFHgAAygUAIB8AANAFACCCAgAAywUAIIMCAADPBQAgiAIAABUAIAUeAADIBQAgHwAAzQUAIIICAADJBQAggwIAAMwFACCIAgAAIwAgCAsAAMoDACAQAADLAwAgzQEBAAAAAdQBQAAAAAHVAUAAAAAB5QEBAAAAAfcBAgAAAAH4AQEAAAABAx4AAMoFACCCAgAAywUAIIgCAAAVACADHgAAyAUAIIICAADJBQAgiAIAACMAIAQeAAC8AwAwggIAAL0DADCEAgAAvwMAIIgCAADAAwAwBB4AAJwDADCCAgAAnQMAMIQCAACfAwAgiAIAAKADADAEHgAAjQMAMIICAACOAwAwhAIAAJADACCIAgAAkQMAMAAAAAAAAAAABR4AAMMFACAfAADGBQAgggIAAMQFACCDAgAAxQUAIIgCAACnAgAgAx4AAMMFACCCAgAAxAUAIIgCAACnAgAgAAAAAAAFhQIQAAAAAYsCEAAAAAGMAhAAAAABjQIQAAAAAY4CEAAAAAEHHgAApwUAIB8AAMEFACCCAgAAqAUAIIMCAADABQAghgIAABEAIIcCAAARACCIAgAAmQEAIAceAAClBQAgHwAAvgUAIIICAACmBQAggwIAAL0FACCGAgAAGAAghwIAABgAIIgCAACBAQAgBx4AAKMFACAfAAC7BQAgggIAAKQFACCDAgAAugUAIIYCAAAcACCHAgAAHAAgiAIAALEBACALHgAAqwQAMB8AAK8EADCCAgAArAQAMIMCAACtBAAwhAIAAK4EACCFAgAAwAMAMIYCAADAAwAwhwIAAMADADCIAgAAwAMAMIkCAACwBAAwigIAAMMDADALHgAAhwQAMB8AAIwEADCCAgAAiAQAMIMCAACJBAAwhAIAAIoEACCFAgAAiwQAMIYCAACLBAAwhwIAAIsEADCIAgAAiwQAMIkCAACNBAAwigIAAI4EADALHgAA_AMAMB8AAIAEADCCAgAA_QMAMIMCAAD-AwAwhAIAAP8DACCFAgAArgMAMIYCAACuAwAwhwIAAK4DADCIAgAArgMAMIkCAACBBAAwigIAALEDADALHgAA8wMAMB8AAPcDADCCAgAA9AMAMIMCAAD1AwAwhAIAAPYDACCFAgAAkQMAMIYCAACRAwAwhwIAAJEDADCIAgAAkQMAMIkCAAD4AwAwigIAAJQDADALHgAA5wMAMB8AAOwDADCCAgAA6AMAMIMCAADpAwAwhAIAAOoDACCFAgAA6wMAMIYCAADrAwAwhwIAAOsDADCIAgAA6wMAMIkCAADtAwAwigIAAO4DADACzQEBAAAAAfEBAQAAAAECAAAAMAAgHgAA8gMAIAMAAAAwACAeAADyAwAgHwAA8QMAIAEXAAC5BQAwBwsAAO0CACDKAQAA7AIAMMsBAAAuABDMAQAA7AIAMM0BAQAAAAHlAQEAzAIAIfEBAQDMAgAhAgAAADAAIBcAAPEDACACAAAA7wMAIBcAAPADACAGygEAAO4DADDLAQAA7wMAEMwBAADuAwAwzQEBAMwCACHlAQEAzAIAIfEBAQDMAgAhBsoBAADuAwAwywEAAO8DABDMAQAA7gMAMM0BAQDMAgAh5QEBAMwCACHxAQEAzAIAIQLNAQEAhwMAIfEBAQCHAwAhAs0BAQCHAwAh8QEBAIcDACECzQEBAAAAAfEBAQAAAAEIBAAA2AMAIM0BAQAAAAHUAUAAAAAB1QFAAAAAAeQBAQAAAAHmAQIAAAAB5wEBAAAAAegBAQAAAAECAAAALAAgHgAA-wMAIAMAAAAsACAeAAD7AwAgHwAA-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_wMAIIgCAACuAwAwBB4AAPMDADCCAgAA9AMAMIQCAAD2AwAgiAIAAJEDADAEHgAA5wMAMIICAADoAwAwhAIAAOoDACCIAgAA6wMAMAAAAAUeAACeBQAgHwAAoQUAIIICAACfBQAggwIAAKAFACCIAgAAFQAgAx4AAJ4FACCCAgAAnwUAIIgCAAAVACAAAAAAAAUeAACZBQAgHwAAnAUAIIICAACaBQAggwIAAJsFACCIAgAAFQAgAx4AAJkFACCCAgAAmgUAIIgCAAAVACAAAAALHgAAzAQAMB8AANEEADCCAgAAzQQAMIMCAADOBAAwhAIAAM8EACCFAgAA0AQAMIYCAADQBAAwhwIAANAEADCIAgAA0AQAMIkCAADSBAAwigIAANMEADASAwAAtwQAIAgAALQEACAJAAC1BAAgDAAAuQQAIA0AALgEACAOAAC6BAAgDwAAuwQAIM0BAQAAAAHUAUAAAAAB1QFAAAAAAeYBEAAAAAHpAQEAAAAB6gEBAAAAAesBAQAAAAHsARAAAAAB7QEQAAAAAe4BAQAAAAHvAQEAAAABAgAAABUAIB4AANcEACADAAAAFQAgHgAA1wQAIB8AANYEACABFwAAmAUAMBcDAADPAgAgCAAA9wIAIAkAAPgCACAKAAD5AgAgDAAA8wIAIA0AAPoCACAOAADRAgAgDwAA-wIAIMoBAAD0AgAwywEAABMAEMwBAAD0AgAwzQEBAAAAAdQBQADOAgAh1QFAAM4CACHmARAA9QIAIekBAQAAAAHqAQEAzAIAIesBAQDNAgAh7AEQAPYCACHtARAA9QIAIe4BAQDNAgAh7wEBAM0CACHwAQEAzQIAIQIAAAAVACAXAADWBAAgAgAAANQEACAXAADVBAAgD8oBAADTBAAwywEAANQEABDMAQAA0wQAMM0BAQDMAgAh1AFAAM4CACHVAUAAzgIAIeYBEAD1AgAh6QEBAMwCACHqAQEAzAIAIesBAQDNAgAh7AEQAPYCACHtARAA9QIAIe4BAQDNAgAh7wEBAM0CACHwAQEAzQIAIQ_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-QEBAAAAAfoBEAAAAAH7AQEAAAAB_AEBAAAAAf4BAAAA_gECAgAAAAoAIB4AALIFACADAAAACAAgHgAAsgUAIB8AALYFACAOAAAACAAgBAAAgAUAIBcAALYFACDNAQEAhwMAIc4BAQCHAwAh0AEBAIcDACHUAUAAiQMAIdUBQACJAwAh5AEBAIgDACH5AQEAhwMAIfoBEACmAwAh-wEBAIcDACH8AQEAiAMAIf4BAACnA_4BIgwEAACABQAgzQEBAIcDACHOAQEAhwMAIdABAQCHAwAh1AFAAIkDACHVAUAAiQMAIeQBAQCIAwAh-QEBAIcDACH6ARAApgMAIfsBAQCHAwAh_AEBAIgDACH-AQAApwP-ASIHzQEBAAAAAewBEAAAAAH0AQEAAAAB9QEBAAAAAfYBAQAAAAH3AQIAAAAB-AEBAAAAAQfNAQEAAAAB1AFAAAAAAdUBQAAAAAHkAQEAAAAB5gECAAAAAecBAQAAAAHoAQEAAAABAs0BAQAAAAHxAQEAAAABAwAAABwAIB4AAKMFACAfAAC8BQAgBQAAABwAIBcAALwFACDOAQEAhwMAIdQBQACJAwAh1QFAAIkDACEDzgEBAIcDACHUAUAAiQMAIdUBQACJAwAhAwAAABgAIB4AAKUFACAfAAC_BQAgBQAAABgAIBcAAL8FACDOAQEAhwMAIdQBQACJAwAh1QFAAIkDACEDzgEBAIcDACHUAUAAiQMAIdUBQACJAwAhAwAAABEAIB4AAKcFACAfAADCBQAgBgAAABEAIBcAAMIFACDOAQEAhwMAIdQBQACJAwAh1QFAAIkDACHzAUAAiQMAIQTOAQEAhwMAIdQBQACJAwAh1QFAAIkDACHzAUAAiQMAIQsDAADMAwAgEQAAzQMAIM0BAQAAAAHOAQEAAAABzwEBAAAAAdABAQAAAAHRAQEAAAAB0gEBAAAAAdMBAQAAAAHUAUAAAAAB1QFAAAAAAQIAAACnAgAgHgAAwwUAIAMAAAADACAeAADDBQAgHwAAxwUAIA0AAAADACADAACKAwAgEQAAiwMAIBcAAMcFACDNAQEAhwMAIc4BAQCHAwAhzwEBAIgDACHQAQEAhwMAIdEBAQCHAwAh0gEBAIcDACHTAQEAiAMAIdQBQACJAwAh1QFAAIkDACELAwAAigMAIBEAAIsDACDNAQEAhwMAIc4BAQCHAwAhzwEBAIgDACHQAQEAhwMAIdEBAQCHAwAh0gEBAIcDACHTAQEAiAMAIdQBQACJAwAh1QFAAIkDACEGCwAAxwQAIAwAAKoEACDNAQEAAAABzgEBAAAAAeUBAQAAAAHyAQIAAAABAgAAACMAIB4AAMgFACATCAAAtAQAIAkAALUEACAKAAC2BAAgDAAAuQQAIA0AALgEACAOAAC6BAAgDwAAuwQAIM0BAQAAAAHUAUAAAAAB1QFAAAAAAeYBEAAAAAHpAQEAAAAB6gEBAAAAAesBAQAAAAHsARAAAAAB7QEQAAAAAe4BAQAAAAHvAQEAAAAB8AEBAAAAAQIAAAAVACAeAADKBQAgAwAAACEAIB4AAMgFACAfAADOBQAgCAAAACEAIAsAAMYEACAMAACTBAAgFwAAzgUAIM0BAQCHAwAhzgEBAIcDACHlAQEAhwMAIfIBAgCXAwAhBgsAAMYEACAMAACTBAAgzQEBAIcDACHOAQEAhwMAIeUBAQCHAwAh8gECAJcDACEDAAAAEwAgHgAAygUAIB8AANEFACAVAAAAEwAgCAAA3wMAIAkAAOADACAKAADhAwAgDAAA5AMAIA0AAOMDACAOAADlAwAgDwAA5gMAIBcAANEFACDNAQEAhwMAIdQBQACJAwAh1QFAAIkDACHmARAA3gMAIekBAQCHAwAh6gEBAIcDACHrAQEAiAMAIewBEACmAwAh7QEQAN4DACHuAQEAiAMAIe8BAQCIAwAh8AEBAIgDACETCAAA3wMAIAkAAOADACAKAADhAwAgDAAA5AMAIA0AAOMDACAOAADlAwAgDwAA5gMAIM0BAQCHAwAh1AFAAIkDACHVAUAAiQMAIeYBEADeAwAh6QEBAIcDACHqAQEAhwMAIesBAQCIAwAh7AEQAKYDACHtARAA3gMAIe4BAQCIAwAh7wEBAIgDACHwAQEAiAMAIQbNAQEAAAAB1AFAAAAAAdUBQAAAAAHlAQEAAAAB9wECAAAAAfgBAQAAAAEGAwAAqQQAIAsAAMcEACDNAQEAAAABzgEBAAAAAeUBAQAAAAHyAQIAAAABAgAAACMAIB4AANMFACATAwAAtwQAIAgAALQEACAJAAC1BAAgCgAAtgQAIA0AALgEACAOAAC6BAAgDwAAuwQAIM0BAQAAAAHUAUAAAAAB1QFAAAAAAeYBEAAAAAHpAQEAAAAB6gEBAAAAAesBAQAAAAHsARAAAAAB7QEQAAAAAe4BAQAAAAHvAQEAAAAB8AEBAAAAAQIAAAAVACAeAADVBQAgAwAAACEAIB4AANMFACAfAADZBQAgCAAAACEAIAMAAJIEACALAADGBAAgFwAA2QUAIM0BAQCHAwAhzgEBAIcDACHlAQEAhwMAIfIBAgCXAwAhBgMAAJIEACALAADGBAAgzQEBAIcDACHOAQEAhwMAIeUBAQCHAwAh8gECAJcDACEDAAAAEwAgHgAA1QUAIB8AANwFACAVAAAAEwAgAwAA4gMAIAgAAN8DACAJAADgAwAgCgAA4QMAIA0AAOMDACAOAADlAwAgDwAA5gMAIBcAANwFACDNAQEAhwMAIdQBQACJAwAh1QFAAIkDACHmARAA3gMAIekBAQCHAwAh6gEBAIcDACHrAQEAiAMAIewBEACmAwAh7QEQAN4DACHuAQEAiAMAIe8BAQCIAwAh8AEBAIgDACETAwAA4gMAIAgAAN8DACAJAADgAwAgCgAA4QMAIA0AAOMDACAOAADlAwAgDwAA5gMAIM0BAQCHAwAh1AFAAIkDACHVAUAAiQMAIeYBEADeAwAh6QEBAIcDACHqAQEAhwMAIesBAQCIAwAh7AEQAKYDACHtARAA3gMAIe4BAQCIAwAh7wEBAIgDACHwAQEAiAMAIQfNAQEAAAAB5QEBAAAAAewBEAAAAAH1AQEAAAAB9gEBAAAAAfcBAgAAAAH4AQEAAAABCs0BAQAAAAHOAQEAAAAB0AEBAAAAAdQBQAAAAAHVAUAAAAAB-QEBAAAAAfoBEAAAAAH7AQEAAAAB_AEBAAAAAf4BAAAA_gECEwMAALcEACAIAAC0BAAgCQAAtQQAIAoAALYEACAMAAC5BAAgDQAAuAQAIA8AALsEACDNAQEAAAAB1AFAAAAAAdUBQAAAAAHmARAAAAAB6QEBAAAAAeoBAQAAAAHrAQEAAAAB7AEQAAAAAe0BEAAAAAHuAQEAAAAB7wEBAAAAAfABAQAAAAECAAAAFQAgHgAA3wUAIAMAAAATACAeAADfBQAgHwAA4wUAIBUAAAATACADAADiAwAgCAAA3wMAIAkAAOADACAKAADhAwAgDAAA5AMAIA0AAOMDACAPAADmAwAgFwAA4wUAIM0BAQCHAwAh1AFAAIkDACHVAUAAiQMAIeYBEADeAwAh6QEBAIcDACHqAQEAhwMAIesBAQCIAwAh7AEQAKYDACHtARAA3gMAIe4BAQCIAwAh7wEBAIgDACHwAQEAiAMAIRMDAADiAwAgCAAA3wMAIAkAAOADACAKAADhAwAgDAAA5AMAIA0AAOMDACAPAADmAwAgzQEBAIcDACHUAUAAiQMAIdUBQACJAwAh5gEQAN4DACHpAQEAhwMAIeoBAQCHAwAh6wEBAIgDACHsARAApgMAIe0BEADeAwAh7gEBAIgDACHvAQEAiAMAIfABAQCIAwAhB80BAQAAAAHUAUAAAAAB1QFAAAAAAeUBAQAAAAHmAQIAAAAB5wEBAAAAAegBAQAAAAEDBAQCCwAFEAAMBAMHAQcAEg44DhELAwMEDAIHABEMEAQDBQADCwAFEAAMCQMgAQcAEAgSBgkZCAodCgwpBA0kDA4tDg8xDwIGFgUHAAcBBhcAAgYaBQcACQEGGwACBh4FBwALAQYfAAQDJQEHAA0LAAUMJgQCAycADCgAAgQAAgsABQELAAUFAzIADDQADTMADjUADzYAAQw3AAMDOQAOOwAROgAAAwRFAgsABRAADAMESwILAAUQAAwFBwAXJAAYJQAZJgAaJwAbAAAAAAAFBwAXJAAYJQAZJgAaJwAbAQRdAgEEYwIFBwAgJAAhJQAiJgAjJwAkAAAAAAAFBwAgJAAhJQAiJgAjJwAkAwUAAwsABRAADAMFAAMLAAUQAAwFBwApJAAqJQArJgAsJwAtAAAAAAAFBwApJAAqJQArJgAsJwAtAAADBwAyJgAzJwA0AAAAAwcAMiYAMycANAAAAwcAOSYAOicAOwAAAAMHADkmADonADsAAAMHAEAmAEEnAEIAAAADBwBAJgBBJwBCAQsABQELAAUFBwBHJABIJQBJJgBKJwBLAAAAAAAFBwBHJABIJQBJJgBKJwBLAQsABQELAAUDBwBQJgBRJwBSAAAAAwcAUCYAUScAUgMI_wEGCYACCAqBAgoDCIcCBgmIAggKiQIKBQcAVyQAWCUAWSYAWicAWwAAAAAABQcAVyQAWCUAWSYAWicAWwIEAAILAAUCBAACCwAFBQcAYCQAYSUAYiYAYycAZAAAAAAABQcAYCQAYSUAYiYAYycAZAAAAwcAaSYAaicAawAAAAMHAGkmAGonAGsSAgETPAEUPQEVPgEWPwEYQQEZQxMaRBQbRwEcSRMdShUgTAEhTQEiThMoURYpUhwqUwMrVAMsVQMtVgMuVwMvWQMwWxMxXB0yXwMzYRM0Yh41ZAM2ZQM3ZhM4aR85aiU6awQ7bAQ8bQQ9bgQ-bwQ_cQRAcxNBdCZCdgRDeBNEeSdFegRGewRHfBNIfyhJgAEuSoIBCEuDAQhMhQEITYYBCE6HAQhPiQEIUIsBE1GMAS9SjgEIU5ABE1SRATBVkgEIVpMBCFeUARNYlwExWZgBNVqaAQZbmwEGXJ0BBl2eAQZenwEGX6EBBmCjARNhpAE2YqYBBmOoARNkqQE3ZaoBBmarAQZnrAETaK8BOGmwATxqsgEKa7MBCmy1AQpttgEKbrcBCm-5AQpwuwETcbwBPXK-AQpzwAETdMEBPnXCAQp2wwEKd8QBE3jHAT95yAFDeskBDHvKAQx8ywEMfcwBDH7NAQx_zwEMgAHRAROBAdIBRIIB1AEMgwHWAROEAdcBRYUB2AEMhgHZAQyHAdoBE4gB3QFGiQHeAUyKAd8BD4sB4AEPjAHhAQ-NAeIBD44B4wEPjwHlAQ-QAecBE5EB6AFNkgHqAQ-TAewBE5QB7QFOlQHuAQ-WAe8BD5cB8AETmAHzAU-ZAfQBU5oB9QEFmwH2AQWcAfcBBZ0B-AEFngH5AQWfAfsBBaAB_QEToQH-AVSiAYMCBaMBhQITpAGGAlWlAYoCBaYBiwIFpwGMAhOoAY8CVqkBkAJcqgGRAg6rAZICDqwBkwIOrQGUAg6uAZUCDq8BlwIOsAGZAhOxAZoCXbIBnAIOswGeAhO0AZ8CXrUBoAIOtgGhAg63AaICE7gBpQJfuQGmAmW6AagCArsBqQICvAGrAgK9AawCAr4BrQICvwGvAgLAAbECE8EBsgJmwgG0AgLDAbYCE8QBtwJnxQG4AgLGAbkCAscBugITyAG9AmjJAb4CbA"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/enums.ts
var OrderStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED"
};

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new PrismaPg({ connectionString });
var prisma = new PrismaClient({ adapter });

// src/helper/appError.ts
var AppError = class extends Error {
  statusCode;
  constructor(statusCode, message, ...args) {
    super(message, ...args);
    this.statusCode = statusCode;
  }
};
var appError_default = AppError;

// src/module/auth/auth.service.ts
var signup = async (userData) => {
  const created = await prisma.user.create({
    data: {
      name: userData.name,
      phone: userData.phone,
      email: userData.email,
      password: userData.password
    }
  });
  return created;
};
var isUserExists = async (phone, email2) => {
  const user = await prisma.user.count({
    where: {
      OR: [
        { phone },
        { email: email2 }
      ]
    }
  });
  return user > 0;
};
var login = async (loginData) => {
  const user = await prisma.user.findUnique({
    where: {
      phone: loginData.phone
    }
  });
  if (!user) {
    throw new appError_default(400, "Phone number or password is incorrect");
  }
  const isPasswordValid = await bcrypt.compare(loginData.password, user.password);
  if (!isPasswordValid) {
    throw new appError_default(400, "Phone number or password is incorrect");
  }
  return user;
};
var AuthService = {
  signup,
  login,
  isUserExists
};

// src/utils/sendResponse.ts
var sendResponse = (res, responseData) => {
  res.status(responseData.code).json(
    {
      ok: responseData.ok,
      message: responseData.message,
      data: responseData.data || null
    }
  );
};
var sendResponse_default = sendResponse;

// src/module/auth/auth.controller.ts
import jwt from "jsonwebtoken";

// src/config/env.ts
import dotenv from "dotenv";
import path2 from "path";
dotenv.config({
  path: path2.join(process.cwd(), ".env")
});
var requiredEnvVars = [
  "PORT",
  "NODE_ENV",
  "DATABASE_URL",
  "FRONTEND_URL",
  "JWT_SECRET",
  "BACKEND_URL",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "CLOUDINARY_FOLDER",
  "APP_EMAIL",
  "APP_PASSWORD",
  "APP_HOST",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "ADMIN_NAME",
  "ADMIN_PHONE"
];
requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    throw new Error(`Environment variable ${varName} is not set.`);
  }
});
var env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 8080,
  DATABASE_URL: process.env.DATABASE_URL || "",
  FRONTEND_URL: process.env.FRONTEND_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  BACKEND_URL: process.env.BACKEND_URL || "",
  CLOUDINARY: {
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
    CLOUDINARY_FOLDER: process.env.CLOUDINARY_FOLDER || ""
  },
  APP: {
    APP_EMAIL: process.env.APP_EMAIL || "",
    APP_PASSWORD: process.env.APP_PASSWORD || "",
    APP_HOST: process.env.APP_HOST || ""
  },
  ADMIN: {
    ADMIN_EMAIL: process.env.ADMIN_EMAIL || "",
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "",
    ADMIN_NAME: process.env.ADMIN_NAME || "",
    ADMIN_PHONE: process.env.ADMIN_PHONE || ""
  }
};

// src/module/auth/auth.controller.ts
var signup2 = catchAsync_default(async (req, res) => {
  const data = req.body;
  const isExists = await AuthService.isUserExists(data.phone, data.email);
  if (isExists) {
    return sendResponse_default(res, {
      code: 400,
      ok: false,
      message: "User already exists"
    });
  }
  const hash = await bcrypt2.hash(data.password, 10);
  data.password = hash;
  const created = await AuthService.signup(data);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "User created successfully",
    data: created
  });
});
var login2 = catchAsync_default(async (req, res) => {
  const data = req.body;
  const user = await AuthService.login(data);
  const tokenData = {
    id: user.id,
    role: user.role
  };
  const token = jwt.sign(tokenData, env.JWT_SECRET, {
    expiresIn: 30 * 24 * 60 * 60
    // 30 days
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    // Set secure flag in production
    sameSite: "lax",
    // Adjust sameSite attribute as needed
    maxAge: 30 * 24 * 60 * 60 * 1e3
    // 30 days
  });
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "User logged in successfully",
    data: {
      token,
      user: {
        name: user.name,
        phone: user.phone,
        role: user.role
      }
    }
  });
});
var AuthController = {
  signup: signup2,
  login: login2
};

// src/middleware/validateRequest.ts
var validateRequest = (zodSchema) => {
  return (req, res, next) => {
    const result = zodSchema.safeParse(req.body);
    if (!result.success) {
      next(result.error);
      return;
    }
    req.body = result.data;
    next();
  };
};
var validateRequest_default = validateRequest;

// src/module/auth/auth.validations.ts
import * as z from "zod";
var signupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(11, "Phone number must be at least 11 characters long").max(15, "Phone number must be at most 15 characters long"),
  email: z.email("Invalid email address").optional(),
  password: z.string().min(6, "Password must be at least 6 characters long")
});
var loginSchema = z.object({
  phone: z.string().min(1, "Phone number is required"),
  password: z.string().min(6, "Password must be at least 6 characters long")
});

// src/module/auth/auth.routes.ts
var router = Router();
router.post("/signup", validateRequest_default(signupSchema), AuthController.signup);
router.post("/login", validateRequest_default(loginSchema), AuthController.login);
var authRouter = router;

// src/module/admin/product/product.routes.ts
import { Router as Router2 } from "express";

// src/config/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
cloudinary.config({
  cloud_name: env.CLOUDINARY.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY.CLOUDINARY_API_SECRET
});
var storage = multer.memoryStorage();
var upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
  // Limit file size to 5MB,
});
var uploadToCloudinary = async (options) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `${env.CLOUDINARY.CLOUDINARY_FOLDER}/${options.folder}`,
        resource_type: options.resource_type || "auto"
        // public_id: options.file.originalname.split('.').slice(0, -1).join('.') + "_" + new Date().getTime() + Math.floor(Math.random() * 10000), // Use original file name without extension as public_id,
        // use_filename: true, // use the original file name as the public_id,
        // unique_filename: true, // Ensure the file name is unique by adding a random string,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else if (result) {
          resolve(result);
        }
      }
    );
    stream.end(options.file.buffer);
  });
};
var cloudinary_default = cloudinary;

// src/module/admin/product/product.validation.ts
import * as z2 from "zod";
var productSchema = z2.object({
  title: z2.string().min(3, "Title must be at least 3 characters long"),
  description: z2.string().min(10, "Description must be at least 10 characters long"),
  price: z2.number().positive("Price must be a positive number"),
  brand_name: z2.string().min(1, "Brand name is required"),
  category_name: z2.string().min(1, "Category name is required"),
  colors: z2.array(z2.object({
    name: z2.string().min(1, "Color name is required"),
    stock: z2.number().int().nonnegative("Stock must be a non-negative integer")
  })).min(1, "At least one color is required")
});
var editProductSchema = z2.object({
  title: z2.string().min(3, "Title must be at least 3 characters long"),
  description: z2.string().min(10, "Description must be at least 10 characters long"),
  price: z2.number().positive("Price must be a positive number"),
  brand_name: z2.string().min(1, "Brand name is required"),
  category_name: z2.string().min(1, "Category name is required"),
  discounted_price: z2.number().positive("Discounted price must be a positive number").nullable(),
  offer_name: z2.string().min(1, "Offer name is required").nullable()
});
var editProductColorSchema = z2.object({
  name: z2.string().min(1, "Color name is required"),
  stock: z2.number().int().nonnegative("Stock must be a non-negative integer")
});
var productColorSchema = z2.object({
  productId: z2.string().min(1, "Product ID is required"),
  name: z2.string().min(1, "Color name is required"),
  stock: z2.number().int().nonnegative("Stock must be a non-negative integer")
});

// src/utils/nanoId.ts
import { customAlphabet } from "nanoid";
var nanoId = customAlphabet(
  "ABCDEDGHIJKLMNPQURSTUVWXYZ123456789",
  8
);

// src/module/admin/product/product.service.ts
var addProduct = async ({ data, images }) => {
  const product = await prisma.product.create({
    data: {
      sku: nanoId(),
      title: data.title,
      description: data.description,
      price: data.price,
      brand_name: data.brand_name,
      category_name: data.category_name,
      colors: {
        create: data.colors
      },
      productImages: {
        create: images
      }
    }
  });
  return product;
};
var editProduct = async (productId, data) => {
  const product = await prisma.product.count({
    where: {
      id: productId
    }
  });
  if (product === 0) {
    throw new appError_default(404, `Product not found`);
  }
  await prisma.product.update({
    where: {
      id: productId
    },
    data: {
      title: data.title,
      description: data.description,
      price: data.price,
      brand_name: data.brand_name,
      category_name: data.category_name,
      discounted_price: data.discounted_price,
      offer_name: data.offer_name
    }
  });
};
var updateProductColor = async (colorId, data) => {
  const color = await prisma.color.count({
    where: {
      id: colorId
    }
  });
  if (color === 0) {
    throw new appError_default(404, `Color not found for the product`);
  }
  await prisma.color.update({
    where: {
      id: colorId
    },
    data: {
      name: data.name,
      stock: data.stock
    }
  });
};
var addProductColor = async (data) => {
  const product = await prisma.product.count({
    where: {
      id: data.productId
    }
  });
  if (product === 0) {
    throw new appError_default(404, `Product not found`);
  }
  const existingColor = await prisma.color.count({
    where: {
      productId: data.productId,
      name: data.name
    }
  });
  if (existingColor > 0) {
    throw new appError_default(400, `Color with name ${data.name} already exists for the product`);
  }
  const color = await prisma.color.create({
    data: {
      productId: data.productId,
      name: data.name,
      stock: data.stock
    },
    select: {
      id: true,
      name: true,
      stock: true
    }
  });
  return color;
};
var deleteProductImage = async (imageId) => {
  const image = await prisma.productImage.count({
    where: {
      url: {
        contains: imageId
      }
    }
  });
  if (image === 0) {
    throw new appError_default(404, `Image not found`);
  }
  try {
    await prisma.productImage.deleteMany({
      where: {
        url: {
          contains: imageId
        }
      }
    });
  } catch (error) {
    throw new appError_default(500, `Failed to delete image`);
  }
  await cloudinary_default.uploader.destroy(`${env.CLOUDINARY.CLOUDINARY_FOLDER}/products/${imageId}`);
};
var addProductImages = async (productId, images) => {
  const product = await prisma.product.count({
    where: {
      id: productId
    }
  });
  if (product === 0) {
    throw new appError_default(404, `Product not found`);
  }
  await prisma.productImage.createMany({
    data: images.map((image) => ({
      productId,
      url: image.url
    }))
  });
};
var productService = {
  addProduct,
  editProduct,
  updateProductColor,
  addProductColor,
  deleteProductImage,
  addProductImages
};

// src/module/admin/product/product.controller.ts
var addProduct2 = catchAsync_default(async (req, res) => {
  const { error, data } = productSchema.safeParse(JSON.parse(req.body.data));
  if (!data || error) {
    return sendResponse_default(res, {
      code: 400,
      ok: false,
      message: "Required fields are missing or invalid",
      data: error
    });
  }
  const files = req.files;
  if (!files || files.length === 0) {
    return sendResponse_default(res, {
      code: 400,
      ok: false,
      message: "No images uploaded"
    });
  }
  const uploadedImages = await Promise.all(files.map(async (file) => {
    const image = await uploadToCloudinary({
      file,
      folder: "products",
      resource_type: "image"
    });
    return {
      url: image.secure_url
    };
  }));
  const uploaded = await productService.addProduct({
    data,
    images: uploadedImages
  });
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Product added successfully",
    data: uploaded
  });
});
var editProduct2 = catchAsync_default(async (req, res) => {
  const productId = req.params.productId;
  const data = req.body;
  await productService.editProduct(productId, data);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product edited successfully",
    data: null
  });
});
var updateProductColor2 = catchAsync_default(async (req, res) => {
  const colorId = req.params.colorId;
  const data = req.body;
  await productService.updateProductColor(colorId, data);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product color updated successfully",
    data: null
  });
});
var addProductColor2 = catchAsync_default(async (req, res) => {
  const data = req.body;
  const color = await productService.addProductColor(data);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Product color added successfully",
    data: color
  });
});
var deleteProductImage2 = catchAsync_default(async (req, res) => {
  const imageId = req.params.imageId;
  await productService.deleteProductImage(imageId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product image deleted successfully",
    data: null
  });
});
var addProductImages2 = catchAsync_default(async (req, res) => {
  const productId = req.params.productId;
  const files = req.files;
  if (!files || files.length === 0) {
    return sendResponse_default(res, {
      code: 400,
      ok: false,
      message: "No images uploaded"
    });
  }
  const uploadedImages = await Promise.all(files.map(async (file) => {
    const image = await uploadToCloudinary({
      file,
      folder: "products",
      resource_type: "image"
    });
    return {
      url: image.secure_url
    };
  }));
  await productService.addProductImages(productId, uploadedImages);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product images added successfully",
    data: null
  });
});
var productController = {
  addProduct: addProduct2,
  editProduct: editProduct2,
  updateProductColor: updateProductColor2,
  addProductColor: addProductColor2,
  deleteProductImage: deleteProductImage2,
  addProductImages: addProductImages2
};

// src/module/admin/product/product.routes.ts
var router2 = Router2();
router2.post("/", upload.array("images", 5), productController.addProduct);
router2.put("/:productId", validateRequest_default(editProductSchema), productController.editProduct);
router2.post("/colors", validateRequest_default(productColorSchema), productController.addProductColor);
router2.patch("/colors/:colorId", validateRequest_default(editProductColorSchema), productController.updateProductColor);
router2.delete("/images/:imageId", productController.deleteProductImage);
router2.put("/images/:productId", upload.array("images", 4), productController.addProductImages);
var adminProductRouter = router2;

// src/module/admin/catalog/catalog.routes.ts
import { Router as Router3 } from "express";

// src/module/admin/catalog/catalog.service.ts
var addBrand = async (name) => {
  const isExists = await prisma.brand.count({
    where: {
      name
    }
  }) > 0;
  if (isExists) {
    throw new appError_default(400, "Brand already exists");
  }
  const brand = await prisma.brand.create({
    data: {
      name
    }
  });
  return brand;
};
var addCategory = async (name) => {
  const isExists = await prisma.category.count({
    where: {
      name
    }
  }) > 0;
  if (isExists) {
    throw new appError_default(400, "Category already exists");
  }
  const category = await prisma.category.create({
    data: {
      name
    }
  });
  return category;
};
var addOffer = async (data) => {
  const isExists = await prisma.offer.count({
    where: {
      name: data.name
    }
  }) > 0;
  if (isExists) {
    throw new appError_default(400, "Offer already exists");
  }
  const offer = await prisma.offer.create({
    data: {
      name: data.name,
      expirationDate: new Date(data.expirationDate)
    }
  });
  return offer;
};
var CatalogService = {
  addBrand,
  addCategory,
  addOffer
};

// src/module/admin/catalog/catalog.controller.ts
var addBrand2 = catchAsync_default(async (req, res) => {
  const { name } = req.body;
  const brand = await CatalogService.addBrand(name);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Brand added successfully",
    data: brand
  });
});
var addCategory2 = catchAsync_default(async (req, res) => {
  const { name } = req.body;
  const category = await CatalogService.addCategory(name);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Category added successfully",
    data: category
  });
});
var addOffer2 = catchAsync_default(async (req, res) => {
  const data = req.body;
  const offer = await CatalogService.addOffer(data);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Offer added successfully",
    data: offer
  });
});
var CatalogController = {
  addBrand: addBrand2,
  addCategory: addCategory2,
  addOffer: addOffer2
};

// src/module/admin/catalog/catalog.validation.ts
import * as z3 from "zod";
var addBrandSchema = z3.object({
  name: z3.string().min(1, "Brand name is required")
});
var addCategorySchema = z3.object({
  name: z3.string().min(1, "Category name is required")
});
var addOfferSchema = z3.object({
  name: z3.string().min(1, "Offer name is required"),
  expirationDate: z3.string().refine((date) => new Date(date) > /* @__PURE__ */ new Date(), {
    message: "Expiration date must be in the future"
  })
});

// src/module/admin/catalog/catalog.routes.ts
var router3 = Router3();
router3.post("/brands", validateRequest_default(addBrandSchema), CatalogController.addBrand);
router3.post("/categories", validateRequest_default(addCategorySchema), CatalogController.addCategory);
router3.post("/offers", validateRequest_default(addOfferSchema), CatalogController.addOffer);
var catalogRouter = router3;

// src/middleware/auth.ts
import jwt2 from "jsonwebtoken";
import status from "http-status";
var auth = (...roles) => {
  return async (req, res, next) => {
    try {
      const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
      if (!token) {
        return sendResponse_default(res, {
          code: status.UNAUTHORIZED,
          ok: false,
          message: "Unauthorized: No token provided",
          data: null
        });
      }
      const decodedToken = jwt2.verify(token, env.JWT_SECRET);
      if (decodedToken && typeof decodedToken === "object" && "role" in decodedToken) {
        const userRole = decodedToken.role;
        if (!roles.includes(userRole)) {
          return sendResponse_default(res, {
            code: status.FORBIDDEN,
            ok: false,
            message: "Forbidden: Insufficient permissions",
            data: null
          });
        }
      } else {
        return sendResponse_default(res, {
          code: status.UNAUTHORIZED,
          ok: false,
          message: "Unauthorized: Invalid token",
          data: null
        });
      }
      req.user = decodedToken;
      next();
    } catch (error) {
      console.error("Authorization error:", error);
      next(error);
    }
  };
};

// src/module/public/public.routes.ts
import { Router as Router4 } from "express";

// src/module/public/public.service.ts
var getAllCategories = async () => {
  const categories = await prisma.category.findMany({
    select: {
      name: true
    }
  });
  const categoriesFormat = categories.map((category) => category.name);
  return categoriesFormat;
};
var getAllBrands = async () => {
  const brands = await prisma.brand.findMany({
    select: {
      name: true
    }
  });
  const brandsFormat = brands.map((brand) => brand.name);
  return brandsFormat;
};
var getAllOffers = async () => {
  const offers = await prisma.offer.findMany({
    select: {
      name: true
    }
  });
  const offersFormat = offers.map((offer) => offer.name);
  return offersFormat;
};
var getCartsProductById = async (productId) => {
  const product = await prisma.product.findUnique({
    where: {
      id: productId
    },
    select: {
      id: true,
      title: true,
      price: true,
      discounted_price: true,
      colors: {
        select: {
          id: true,
          name: true
        }
      },
      productImages: {
        select: {
          url: true
        },
        take: 1
      }
    }
  });
  return product;
};
var getOrderProductById = async ({ productId, colorId, quantity }) => {
  const [product, color] = await Promise.all([
    prisma.product.findUnique({
      where: {
        id: productId
      },
      select: {
        id: true,
        sku: true,
        title: true,
        price: true,
        discounted_price: true
      }
    }),
    prisma.color.findUnique({
      where: {
        id: colorId,
        productId
      },
      select: {
        id: true,
        name: true,
        stock: true
      }
    })
  ]);
  if (!product) {
    throw new appError_default(404, "Selected product no longer available");
  }
  if (!color) {
    throw new appError_default(404, `Color not available for ${product.title}`);
  }
  if (color.stock < quantity) {
    throw new appError_default(400, `Only ${color.stock} items available for ${product.title} in ${color.name}`);
  }
  return {
    product: {
      id: product.id,
      sku: product.sku,
      title: product.title,
      price: Number(product.discounted_price ?? product.price)
    },
    color,
    quantity
  };
};
var productAvailabilityCheck = async (products) => {
  const quantitiesByColor = /* @__PURE__ */ new Map();
  for (const item of products) {
    quantitiesByColor.set(
      item.colorId,
      (quantitiesByColor.get(item.colorId) ?? 0) + item.quantity
    );
  }
  for (const [colorId, quantity] of quantitiesByColor) {
    const color = await prisma.color.findUnique({
      where: {
        id: colorId
      },
      select: {
        name: true,
        stock: true,
        product: {
          select: {
            title: true
          }
        }
      }
    });
    if (!color) {
      throw new appError_default(404, `Color with ID ${colorId} not found`);
    }
    if (color.stock < quantity) {
      throw new appError_default(400, `Only ${color.stock} items available for color ${color.name} in ${color.product.title}`);
    }
  }
  return quantitiesByColor;
};
var placeOrder = async (userId, details, products, totalAmount, quantitiesByColor) => {
  return prisma.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        orderCode: `ORD-${nanoId()}`,
        name: details.name,
        phone: details.phone,
        address: details.address,
        userId,
        note: details.note,
        totalAmount
      }
    });
    await tx.orderItem.createMany({
      data: products.map((item) => ({
        orderId: newOrder.id,
        productId: item.product.id,
        productSku: item.product.sku,
        productTitle: item.product.title,
        colorId: item.color.id,
        quantity: item.quantity,
        price: item.product.price
      }))
    });
    for (const [colorId, quantity] of quantitiesByColor) {
      await tx.color.update({
        where: {
          id: colorId
        },
        data: {
          stock: {
            decrement: quantity
          }
        }
      });
    }
    return newOrder;
  });
};
var cancelOrder = async (orderId, userId) => {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },
    select: {
      id: true,
      userId: true,
      status: true
    }
  });
  if (!order) {
    throw new appError_default(404, "Order not found");
  }
  if (order.userId && order.userId !== userId) {
    throw new appError_default(403, "You are not authorized to cancel this order");
  }
  if (order.status === OrderStatus.CANCELLED) {
    throw new appError_default(400, "Order is already canceled");
  }
  if (order.status !== OrderStatus.PENDING) {
    throw new appError_default(400, "You can only cancel orders that are in pending status. Please contact support for further assistance.");
  }
  await prisma.order.update({
    where: {
      id: orderId
    },
    data: {
      status: OrderStatus.CANCELLED
    }
  });
};
var getGuestOrderDetails = async (orderIds) => {
  const orders = await prisma.order.findMany({
    where: {
      id: {
        in: orderIds
      }
    }
  });
  return orders;
};
var getOrderDetailsById = async (orderId, userId) => {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },
    include: {
      orderItems: {
        include: {
          color: {
            select: {
              name: true
            }
          }
        },
        omit: {
          colorId: true,
          orderId: true
        }
      }
    }
  });
  if (!order) {
    throw new appError_default(404, "Order not found");
  }
  if (order.userId && order.userId !== userId) {
    throw new appError_default(403, "You are not authorized to view this order");
  }
  return order;
};
var publicService = {
  getAllCategories,
  getAllBrands,
  getAllOffers,
  getCartsProductById,
  getOrderProductById,
  placeOrder,
  productAvailabilityCheck,
  cancelOrder,
  getGuestOrderDetails,
  getOrderDetailsById
};

// src/module/public/public.controller.ts
var gestAllCategories = catchAsync_default(async (req, res) => {
  const categories = await publicService.getAllCategories();
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Categories fetched successfully",
    data: categories
  });
});
var getAllBrands2 = catchAsync_default(async (req, res) => {
  const brands = await publicService.getAllBrands();
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Brands fetched successfully",
    data: brands
  });
});
var getAllOffers2 = catchAsync_default(async (req, res) => {
  const offers = await publicService.getAllOffers();
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Offers fetched successfully",
    data: offers
  });
});
var getGuestCartsDetails = catchAsync_default(async (req, res) => {
  const data = req.body;
  const productDetails = await Promise.all(data.map(async (item) => {
    const product = await publicService.getCartsProductById(item.productId);
    if (!product) {
      throw new Error(`Product with ID ${item.productId} not found`);
    }
    const color = product.colors.find((c) => c.id === item.colorId);
    if (!color) {
      throw new Error(`Color with ID ${item.colorId} not found for product ${item.productId}`);
    }
    return {
      id: item.cartId,
      quantity: item.quantity,
      color: {
        id: color.id,
        name: color.name
      },
      product: {
        id: product.id,
        title: product.title,
        price: product.price,
        discounted_price: product.discounted_price,
        image: product.productImages[0]?.url || null,
        colors: product.colors
      }
    };
  }));
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product fetched successfully",
    data: productDetails
  });
});
var placeOrder2 = catchAsync_default(async (req, res) => {
  const { details, products } = req.body;
  const userId = req.user === null ? null : req.user?.id;
  const quantitiesByColor = await publicService.productAvailabilityCheck(products);
  const orderProducts = await Promise.all(products.map(async (item) => {
    return publicService.getOrderProductById(item);
  }));
  const totalAmount = orderProducts.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
  const order = await publicService.placeOrder(userId, details, orderProducts, totalAmount, quantitiesByColor);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order placed successfully",
    data: order
  });
});
var cancelOrder2 = catchAsync_default(async (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.user === null ? null : req.user?.id;
  await publicService.cancelOrder(orderId, userId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order canceled successfully",
    data: null
  });
});
var getGuestOrderDetails2 = catchAsync_default(async (req, res) => {
  const { orders } = req.body;
  const orderDetails = await publicService.getGuestOrderDetails(orders);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order details fetched successfully",
    data: orderDetails
  });
});
var getOrderDetailsById2 = catchAsync_default(async (req, res) => {
  const orderId = req.params.orderId;
  const userId = req.user === null ? null : req.user?.id;
  const orderDetails = await publicService.getOrderDetailsById(orderId, userId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order details fetched successfully",
    data: orderDetails
  });
});
var publicController = {
  gestAllCategories,
  getAllBrands: getAllBrands2,
  getAllOffers: getAllOffers2,
  getGuestCartsDetails,
  placeOrder: placeOrder2,
  cancelOrder: cancelOrder2,
  getGuestOrderDetails: getGuestOrderDetails2,
  getOrderDetailsById: getOrderDetailsById2
};

// src/module/public/public.validation.ts
import * as z4 from "zod";
var GuestCartsSchema = z4.array(z4.object({
  productId: z4.string().nonempty("Product ID is required"),
  colorId: z4.string().nonempty("Color ID is required"),
  quantity: z4.number().int().positive("Quantity must be a positive integer"),
  cartId: z4.string().nonempty("Cart ID is required")
}));
var OrderSchema = z4.object({
  details: z4.object({
    name: z4.string().nonempty("Name is required"),
    phone: z4.string().nonempty("Phone number is required"),
    address: z4.string().nonempty("Address is required"),
    note: z4.string().nullable()
  }),
  products: z4.array(z4.object({
    productId: z4.string().nonempty("Product ID is required"),
    colorId: z4.string().nonempty("Color ID is required"),
    quantity: z4.number().int().positive("Quantity must be a positive integer")
  }))
});
var OrderDetailsSchema = z4.object({
  orders: z4.array(z4.string())
});

// src/middleware/optionalAuth.ts
import jwt3 from "jsonwebtoken";
var optionalAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      req.user = null;
      next();
    }
    const decodedToken = jwt3.verify(token, env.JWT_SECRET);
    if (!(decodedToken && typeof decodedToken === "object" && "role" in decodedToken)) {
      req.user = null;
      next();
    }
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error("Authorization error:", error);
    next(error);
  }
};

// src/module/public/public.routes.ts
var router4 = Router4();
router4.get("/categories", publicController.gestAllCategories);
router4.get("/brands", publicController.getAllBrands);
router4.get("/offers", publicController.getAllOffers);
router4.post("/carts", validateRequest_default(GuestCartsSchema), publicController.getGuestCartsDetails);
router4.post("/orders", optionalAuth, validateRequest_default(OrderSchema), publicController.placeOrder);
router4.patch("/orders/:orderId", optionalAuth, publicController.cancelOrder);
router4.get("/orders", validateRequest_default(OrderDetailsSchema), publicController.getGuestOrderDetails);
router4.get("/orders/:orderId", optionalAuth, publicController.getOrderDetailsById);
var publicRouter = router4;

// src/module/product/product.routes.ts
import { Router as Router5 } from "express";

// src/module/product/product.service.ts
var getProducts = async (filter) => {
  const { text, brand, category, price, offer, page } = filter;
  const products = await prisma.product.findMany({
    where: {
      AND: [
        text ? { title: { contains: text, mode: "insensitive" } } : {},
        brand ? { brand_name: { contains: brand, mode: "insensitive" } } : {},
        category ? { category_name: { contains: category, mode: "insensitive" } } : {},
        offer ? { offer_name: { contains: offer, mode: "insensitive" } } : {}
      ]
    },
    include: {
      productImages: {
        take: 1,
        orderBy: {
          id: "asc"
        },
        select: {
          url: true
        }
      }
    },
    orderBy: price ? { price } : void 0,
    skip: page ? (page - 1) * 10 : 0,
    take: 10,
    omit: {
      description: true,
      createdAt: true,
      updatedAt: true
    }
  });
  const meta = {
    currentPage: page || 1,
    total: products.length
  };
  return { products, meta };
};
var getProductById = async (id) => {
  const product = await prisma.product.findUnique({
    where: {
      id
    },
    include: {
      productImages: {
        orderBy: {
          id: "asc"
        },
        select: {
          url: true
        }
      },
      colors: {
        omit: {
          productId: true
        }
      }
    },
    omit: {
      createdAt: true,
      updatedAt: true
    }
  });
  return product;
};
var productService2 = {
  getProducts,
  getProductById
};

// src/module/product/product.controller.ts
var getProducts2 = catchAsync_default(async (req, res) => {
  const filter = req.query;
  const { products, meta } = await productService2.getProducts(filter);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Products fetched successfully",
    data: {
      products,
      meta
    }
  });
});
var getProductById2 = catchAsync_default(async (req, res) => {
  const { id } = req.params;
  const product = await productService2.getProductById(id);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product fetched successfully",
    data: product
  });
});
var productController2 = {
  getProducts: getProducts2,
  getProductById: getProductById2
};

// src/module/product/product.routes.ts
var router5 = Router5();
router5.get("/", productController2.getProducts);
router5.get("/:id", productController2.getProductById);
var productRouter = router5;

// src/module/cart/cart.routes.ts
import { Router as Router6 } from "express";

// src/module/cart/cart.validation.ts
import * as z5 from "zod";
var addToCartSchema = z5.object({
  productId: z5.string().min(1, "Product ID is required"),
  colorId: z5.string().min(1, "Color ID is required"),
  quantity: z5.number().min(1, "Quantity must be at least 1")
});
var updateCartQuantitySchema = z5.object({
  quantity: z5.number().min(1, "Quantity must be at least 1")
});
var updateCartColorSchema = z5.object({
  colorId: z5.string().min(1, "Color ID is required")
});

// src/module/cart/cart.service.ts
var addCart = async (data, userId) => {
  const { productId, colorId, quantity } = data;
  const cart = await prisma.cart.create({
    data: {
      productId,
      colorId,
      quantity,
      userId
    }
  });
  return cart;
};
var deleteCart = async (cartId, userId) => {
  const cart = await prisma.cart.count({
    where: {
      id: cartId,
      userId
    }
  });
  if (cart === 0) {
    throw new appError_default(404, "Cart not found or you are not authorized to delete this cart");
  }
  await prisma.cart.delete({
    where: {
      id: cartId
    }
  });
  return null;
};
var getCartByUserId = async (userId) => {
  const cart = await prisma.cart.findMany({
    where: {
      userId
    },
    omit: {
      updatedAt: true,
      createdAt: true,
      userId: true,
      productId: true,
      colorId: true
    },
    include: {
      product: {
        select: {
          id: true,
          title: true,
          price: true,
          discounted_price: true,
          colors: {
            select: {
              id: true,
              name: true
            }
          },
          productImages: {
            select: {
              url: true
            },
            take: 1
          }
        }
      },
      color: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
  const formattedCart = cart.map((item) => {
    return {
      id: item.id,
      quantity: item.quantity,
      color: {
        id: item.color.id,
        name: item.color.name
      },
      product: {
        id: item.product.id,
        title: item.product.title,
        price: item.product.price,
        discounted_price: item.product.discounted_price,
        image: item.product.productImages[0]?.url || null,
        colors: item.product.colors
      }
    };
  });
  return formattedCart;
};
var updateCartQuantity = async (cartId, userId, quantity) => {
  const cart = await prisma.cart.count({
    where: {
      id: cartId,
      userId
    }
  });
  if (cart === 0) {
    throw new appError_default(404, "Cart not found or you are not authorized to update this cart");
  }
  const updatedCart = await prisma.cart.update({
    where: {
      id: cartId
    },
    data: {
      quantity
    }
  });
  return updatedCart;
};
var updateCartColor = async (cartId, userId, colorId) => {
  const cart = await prisma.cart.count({
    where: {
      id: cartId,
      userId
    }
  });
  if (cart === 0) {
    throw new appError_default(404, "Cart not found or you are not authorized to update this cart");
  }
  const updatedCart = await prisma.cart.update({
    where: {
      id: cartId
    },
    data: {
      colorId
    }
  });
  return updatedCart;
};
var cartService = {
  addCart,
  deleteCart,
  getCartByUserId,
  updateCartQuantity,
  updateCartColor
};

// src/module/cart/cart.controller.ts
var addCart2 = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  const cart = await cartService.addCart(req.body, userId);
  sendResponse_default(res, {
    code: 201,
    ok: true,
    message: "Product added to cart successfully",
    data: cart
  });
});
var deleteCart2 = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  const cartId = req.params.id;
  const cart = await cartService.deleteCart(cartId, userId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Product removed from cart successfully",
    data: cart
  });
});
var getCartByUserId2 = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  const cart = await cartService.getCartByUserId(userId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Cart retrieved successfully",
    data: cart
  });
});
var updateCartQuantity2 = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  const cartId = req.params.id;
  const { quantity } = req.body;
  const cart = await cartService.updateCartQuantity(cartId, userId, quantity);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Cart updated successfully",
    data: cart
  });
});
var updateCartColor2 = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  const cartId = req.params.id;
  const { colorId } = req.body;
  const cart = await cartService.updateCartColor(cartId, userId, colorId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Cart updated successfully",
    data: cart
  });
});
var cartController = {
  addCart: addCart2,
  deleteCart: deleteCart2,
  getCartByUserId: getCartByUserId2,
  updateCartQuantity: updateCartQuantity2,
  updateCartColor: updateCartColor2
};

// src/module/cart/cart.routes.ts
var router6 = Router6();
router6.post("/", validateRequest_default(addToCartSchema), cartController.addCart);
router6.get("/", cartController.getCartByUserId);
router6.delete("/:id", cartController.deleteCart);
router6.patch("/quantity/:id", validateRequest_default(updateCartQuantitySchema), cartController.updateCartQuantity);
router6.patch("/color/:id", validateRequest_default(updateCartColorSchema), cartController.updateCartColor);
var cartRouter = router6;

// src/module/user/user.routes.ts
import { Router as Router7 } from "express";

// src/module/user/user.service.ts
var getOrders = async (userId) => {
  const orders = await prisma.order.findMany({
    where: {
      userId
    }
  });
  return orders;
};
var userService = {
  getOrders
};

// src/module/user/user.controller.ts
var getUserOrders = catchAsync_default(async (req, res) => {
  const userId = req.user?.id;
  if (!userId) {
    throw new Error("User not authenticated");
  }
  const orders = await userService.getOrders(userId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "User orders fetched successfully",
    data: orders
  });
});
var userController = {
  getUserOrders
};

// src/module/user/user.routes.ts
var router7 = Router7();
router7.get("/orders", userController.getUserOrders);
var userRouter = router7;

// src/module/admin/order/order.routes.ts
import { Router as Router8 } from "express";

// src/module/admin/order/order.service.ts
var buildOrderFilter = (filters) => {
  const { status: status4, startDate, endDate, text } = filters;
  const where = {};
  if (status4) {
    where.status = status4;
  }
  if (startDate || endDate) {
    where.createdAt = {
      ...startDate && { gte: new Date(startDate) },
      ...endDate && { lte: new Date(endDate) }
    };
  }
  if (text?.trim()) {
    where.OR = ["orderCode", "name", "phone", "address"].map((field) => ({
      [field]: {
        contains: text.trim(),
        mode: "insensitive"
      }
    }));
  }
  return where;
};
var getOrders2 = async (filter) => {
  const orders = await prisma.order.findMany({
    where: buildOrderFilter(filter),
    orderBy: {
      createdAt: "desc"
    },
    take: 10,
    skip: filter.page ? (filter.page - 1) * 10 : 0
  });
  const totalOrders = await prisma.order.count({
    where: buildOrderFilter(filter)
  });
  const totalPages = Math.ceil(totalOrders / 10);
  return {
    orders,
    meta: {
      currentPage: filter.page || 1,
      totalPages,
      totalOrders
    }
  };
};
var updateOrder = async (orderId, status4) => {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },
    select: {
      status: true
    }
  });
  if (!order) {
    throw new appError_default(404, "Order not found");
  }
  if (order.status === OrderStatus.CANCELLED) {
    throw new appError_default(400, "Cannot update a cancelled order");
  }
  await prisma.order.update({
    where: {
      id: orderId
    },
    data: {
      status: status4
    }
  });
};
var getOrderDetailsById3 = async (orderId) => {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },
    include: {
      orderItems: {
        include: {
          color: {
            select: {
              id: true,
              name: true,
              stock: true
            }
          }
        },
        omit: {
          colorId: true,
          orderId: true
        }
      }
    }
  });
  if (!order) {
    throw new appError_default(404, "Order not found");
  }
  return order;
};
var adminOrderService = {
  getOrders: getOrders2,
  updateOrder,
  getOrderDetailsById: getOrderDetailsById3
};

// src/module/admin/order/order.controller.ts
var getOrders3 = catchAsync_default(async (req, res) => {
  const filter = req.query;
  const orders = await adminOrderService.getOrders(filter);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Orders fetched successfully",
    data: orders
  });
});
var updateOrder2 = catchAsync_default(async (req, res) => {
  const orderId = req.params.orderId;
  const { status: status4 } = req.body;
  await adminOrderService.updateOrder(orderId, status4);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order updated successfully",
    data: null
  });
});
var getOrderDetailsById4 = catchAsync_default(async (req, res) => {
  const orderId = req.params.orderId;
  const orderDetails = await adminOrderService.getOrderDetailsById(orderId);
  sendResponse_default(res, {
    code: 200,
    ok: true,
    message: "Order details fetched successfully",
    data: orderDetails
  });
});
var adminOrderController = {
  getOrders: getOrders3,
  updateOrder: updateOrder2,
  getOrderDetailsById: getOrderDetailsById4
};

// src/module/admin/order/order.validation.ts
import * as z6 from "zod";
var updateOrderSchema = z6.object({
  status: z6.enum(OrderStatus)
});

// src/module/admin/order/order.routes.ts
var router8 = Router8();
router8.get("/", adminOrderController.getOrders);
router8.get("/:orderId", adminOrderController.getOrderDetailsById);
router8.patch("/:orderId", validateRequest_default(updateOrderSchema), adminOrderController.updateOrder);
var adminOrderRouter = router8;

// src/routes/index.ts
var router9 = Router9();
router9.use("/auth", authRouter);
router9.use("/admin/products", auth("ADMIN" /* ADMIN */), adminProductRouter);
router9.use("/admin/catalog", auth("ADMIN" /* ADMIN */), catalogRouter);
router9.use("/admin/orders", auth("ADMIN" /* ADMIN */), adminOrderRouter);
router9.use("/users", auth("USER" /* USER */), userRouter);
router9.use("/public", publicRouter);
router9.use("/products", productRouter);
router9.use("/carts", auth("USER" /* USER */), cartRouter);
var apiRouter = router9;

// src/middleware/globalError.ts
import status2 from "http-status";
import * as z7 from "zod";
var globalErrorHandler = (err, req, res, next) => {
  if (env.NODE_ENV === "development") {
    console.log("Global Error Handler:", err);
  }
  let statusCode = status2.INTERNAL_SERVER_ERROR;
  let message = "Internal Server Error";
  let zodErrors = [];
  if (err instanceof z7.ZodError) {
    statusCode = status2.BAD_REQUEST;
    message = "Required fields are missing or invalid";
    zodErrors = err.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message
    }));
  } else if (err instanceof appError_default) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof Error) {
    message = err.message;
    statusCode = status2.INTERNAL_SERVER_ERROR;
  }
  res.status(statusCode).json({
    ok: false,
    status: statusCode,
    message,
    error: err,
    zodErrors
  });
};
var globalError_default = globalErrorHandler;

// src/middleware/notFound.ts
import status3 from "http-status";
var notFoundHandler = (req, res) => {
  res.status(status3.NOT_FOUND).json({
    ok: false,
    status: status3.NOT_FOUND,
    message: "Route not found",
    method: req.method,
    url: req.url
  });
};
var notFound_default = notFoundHandler;

// src/middleware/logger.ts
var defaultLogger = (req, res, next) => {
  if (env.NODE_ENV === "development") {
    console.log({
      method: req.method,
      url: req.originalUrl,
      body: req.body,
      query: req.query,
      params: req.params
    });
  }
  next();
};
var logger_default = defaultLogger;

// src/app.ts
var app = express();
dotenv2.config({
  path: path3.join(process.cwd(), ".env")
});
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(express.json());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", logger_default, apiRouter);
app.get("/", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "Welcome to the Electronics Inventory Management System API",
    data: null
  });
});
app.use(notFound_default);
app.use(globalError_default);
var app_default = app;

// src/server.ts
var PORT = process.env.PORT || 8080;
async function startServer() {
  try {
    await prisma.$connect();
    console.log("Connected to the database successfully.");
    app_default.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    prisma.$disconnect();
    process.exit(1);
  }
}
startServer();
