import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { Quote, QuoteDocument } from './schema/quote.schema';

@Injectable()
export class QuotesService implements OnModuleInit {
  constructor(
    @InjectModel(Quote.name) private quoteModel: Model<QuoteDocument>,
  ) {}

  async onModuleInit() {
    const count = await this.quoteModel.countDocuments().exec();
    if (count === 0) {
      const seedQuotes = [
        {
          text: 'The only way to do great work is to love what you do.',
          author: 'Steve Jobs',
        },
        {
          text: 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
          author: 'Winston Churchill',
        },
        {
          text: 'Believe you can and you are halfway there.',
          author: 'Theodore Roosevelt',
        },
        {
          text: 'The future belongs to those who believe in the beauty of their dreams.',
          author: 'Theodore Roosevelt',
        },
        {
          text: 'The only limit to our realization of tomorrow will be our doubts of today.',
          author: 'Franklin D. Roosevelt',
        },
        {
          text: 'The best way to predict the future is to create it.',
          author: 'Peter Drucker',
        },
      ];
      await this.quoteModel.insertMany(seedQuotes);
    }
  }

  async create(createQuoteDto: CreateQuoteDto): Promise<Quote> {
    const createdQuote = new this.quoteModel(createQuoteDto);
    return createdQuote.save();
  }

  async findAll(): Promise<Quote[]> {
    return this.quoteModel.find().exec();
  }

  async findById(id: string): Promise<Quote | null> {
    return this.quoteModel.findById(id).exec();
  }

  async updateMe(
    id: string,
    updateQuoteDto: CreateQuoteDto,
  ): Promise<Quote | null> {
    return this.quoteModel
      .findByIdAndUpdate(id, updateQuoteDto, { new: true })
      .exec();
  }

  async remove(
    id: string,
  ): Promise<{ deletedQuote: Quote; message: string } | null> {
    const deletedQuote = await this.quoteModel.findByIdAndDelete(id).exec();
    if (!deletedQuote) return null;
    return { deletedQuote, message: 'Quote deleted successfully' };
  }
}
