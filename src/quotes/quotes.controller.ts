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
  async createQuote(@Body() createQuoteDto: CreateQuoteDto) {
    return this.quotesService.create(createQuoteDto);
  }

  @Get()
  async findAllQuotes() {
    return this.quotesService.findAll();
  }

  @Get(':id')
  async findQuoteById(@Param('id') id: string) {
    return this.quotesService.findById(id);
  }

  @Patch(':id')
  async updateMe(
    @Param('id') id: string,
    @Body() updateQuoteDto: CreateQuoteDto,
  ) {
    return this.quotesService.updateMe(id, updateQuoteDto);
  }

  @Delete(':id')
  async deleteQuote(@Param('id') id: string) {
    return this.quotesService.remove(id);
  }
}
