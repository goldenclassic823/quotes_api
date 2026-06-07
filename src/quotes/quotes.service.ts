import { Injectable } from '@nestjs/common';
import { CreateQuoteDto } from './dto/create-quote.dto';
@Injectable()
export class QuotesService {
  private quotes = [
    {
      id: 1,
      text: 'The only way to do great work is to love what you do.',
      author: 'Steve Jobs',
    },
    {
      id: 2,
      text: 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
      author: 'Winston Churchill',
    },
    {
      id: 3,
      text: 'Believe you can and you are halfway there.',
      author: 'Theodore Roosevelt',
    },
    {
      id: 4,
      text: 'The future belongs to those who believe in the beauty of their dreams.',
      author: 'Theodore Roosevelt',
    },
    {
      id: 5,
      text: 'The only limit to our realization of tomorrow will be our doubts of today.',
      author: 'Franklin D. Roosevelt',
    },
    {
      id: 6,
      text: 'The best way to predict the future is to create it.',
      author: 'Peter Drucker',
    },
  ];
  create(createQuoteDto: CreateQuoteDto) {
    const lastQuote = this.quotes[this.quotes.length - 1];

    const newQuote = {
      id: lastQuote ? lastQuote.id + 1 : 1,
      ...createQuoteDto,
    };
    this.quotes.push(newQuote);
    return newQuote;
  }

  findAll() {
    return this.quotes;
  }
  findById(id: number) {
    return this.quotes.find((quote) => quote.id === id);
  }
  updateMe(id: number, updateQuoteDto: CreateQuoteDto) {
    const quote = this.findById(id);
    if (!quote) {
      return undefined;
    }
    Object.assign(quote, updateQuoteDto);
    return quote;
  }
  remove(id: number) {
    const index = this.quotes.findIndex((quote) => quote.id === id);
    if (index === -1) {
      return undefined;
    }
    const removedQuote = this.quotes.splice(index, 1);
    return {
      deletedQuote: removedQuote[0],
      message: 'Quote deleted successfully',
    };
  }
}
