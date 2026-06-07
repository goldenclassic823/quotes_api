import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { QuotesService } from './quotes.service';

@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @Post()
  createQuote(@Body() createQuoteDto: CreateQuoteDto) {
    return this.quotesService.create(createQuoteDto);
  }
  @Get()
  findAllQuotes() {
    return this.quotesService.findAll();
  }
  @Get(':id')
  findQuoteById(@Param('id') id: string) {
    return this.quotesService.findById(Number(id));
  }
  @Patch(':id')
  updateMe(@Param('id') id: string, @Body() updateQuoteDto: CreateQuoteDto) {
    return this.quotesService.updateMe(Number(id), updateQuoteDto);
  }
  @Delete(':id')
  deleteQuote(@Param('id') id: string) {
    return this.quotesService.remove(Number(id));
  }
}
