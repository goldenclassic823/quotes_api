import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type QuoteDocument = HydratedDocument<Quote>;

@Schema({ timestamps: true })
export class Quote {
  @Prop({ required: true })
  text!: string;

  @Prop({ required: true })
  author!: string;
}

export const QuoteSchema = SchemaFactory.createForClass(Quote);
