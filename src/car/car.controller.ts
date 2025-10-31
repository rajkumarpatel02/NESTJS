import { Patch ,Param, Body, Controller , Get, Delete, Post} from '@nestjs/common';
import { Car } from 'src/car/car.schema';
import { CarService } from './car.service';

@Controller('car')
export class CarController {
   constructor(private carService: CarService) {}

@Post()
createCar(@Body() body: { name: string, brand: string, features: string[], pricePerDay: number, available: boolean }) {
  return this.carService.createCar(body.name, body.brand, body.features, body.pricePerDay, body.available);
}
   @Get()
   findAll(){
    return this.carService.findAll();
   }

   @Get(':id')
   findCarById(@Param('id') id : string){
    return this.carService.findCarById(id)
   }


//    @Patch(':id')
//    updateCar(@Param('id')id : string, @Body() updateData: Partial<Car>,): Promise<Car>
//    {
//      return this.carService.updateCar(id,updateData)
//    }

@Patch(':id')
updateCar(
  @Param('id') id: string,
  @Body() updateData: Partial<Car>,
): Promise<Car> {
  return this.carService.updateCar(id, updateData);
}


   @Delete(':id')
   deleteCarById(@Param('id') id: string){
     return this.carService.deleteCarById(id)
   }
}


