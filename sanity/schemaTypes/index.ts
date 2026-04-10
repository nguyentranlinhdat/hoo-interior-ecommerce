import { categoryType } from "@/sanity/schemaTypes/categoryType";
import { customerType } from "@/sanity/schemaTypes/customerType";
import { orderType } from "@/sanity/schemaTypes/orderType";
import { productType } from "@/sanity/schemaTypes/productType";
import { type SchemaTypeDefinition } from "sanity";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [customerType, productType, categoryType, orderType],
};
