import { Body, Controller, Get, Post } from '@nestjs/common';
import { DogsService } from './dogs.service';
import { CreateDogDto } from './create-dog.dto';

@Controller('dogs')
export class DogsController {
  constructor(private readonly dogsService: DogsService) { }
  @Get()
  getDogs() {
    return this.dogsService.findAll();
  }
  @Post()
  createDog(@Body() createDogDto: CreateDogDto) {
    return this.dogsService.create(createDogDto);
  }
}
