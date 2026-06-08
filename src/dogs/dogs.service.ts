import { Injectable } from '@nestjs/common';
import { Dog } from './dog.interface';
import { CreateDogDto } from './create-dog.dto';

@Injectable()
export class DogsService {
  private dogs: Dog[] = [];

  findAll() {
    return this.dogs;
  }

  create(createDogDto: CreateDogDto) {
    const dog: Dog = {
      id: this.dogs.length + 1,
      ...createDogDto,
    };
    this.dogs.push(dog);
  }
}
