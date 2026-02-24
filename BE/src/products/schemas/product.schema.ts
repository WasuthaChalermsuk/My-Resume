import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema()
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  stock: number;

  @Prop()
  imageUrl: string;

  @Prop()
  category: string;

  @Prop()
  description: string;

  @Prop()
  availableSizes: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
