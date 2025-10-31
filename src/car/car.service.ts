import { Injectable, NotFoundException } from '@nestjs/common';
import {Car , CarSchema } from './car.schema'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class CarService {
     constructor(
        @InjectModel(Car.name) private readonly carModel: Model<Car>,
      ) {}

     async createCar(name: string, brand: string, features: string[], pricePerDay: number, available: boolean){
           const car = new this.carModel({name, brand, features, pricePerDay, available});
           return car.save();
      }

      async findAll(): Promise<Car[]>{
        return this.carModel.find().exec()
      }
       
     async findCarById(id : string): Promise<Car |null>{
         return this.carModel.findById(id).exec()
      }

async updateCar(id: string, updateData: Partial<Car>): Promise<Car> {
  const updatedCar = await this.carModel
    .findByIdAndUpdate(id, updateData, { new: true })
    .exec();

  if (!updatedCar) {
    throw new NotFoundException(`Car with id ${id} not found`);
  }

  return updatedCar;
}




     async deleteCarById(id : string): Promise<{message: string}>{
        const result = await this.carModel.findByIdAndDelete(id).exec();
        if(!result) throw new NotFoundException(`car with this id not found`)
            return {message : 'Car deleted successfully'};
     }
}
