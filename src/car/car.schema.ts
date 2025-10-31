import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose'

import {Document } from 'mongoose'

@Schema({timestamps: true})
export class Car extends Document{

    @Prop({required: true})
    name : string ; 

    @Prop({required: true})
    brand: string;

    @Prop({required: true})
    features: string[];

    @Prop({required: true})
    pricePerDay: number;

    @Prop({required: true})
    available: boolean;
}

export const CarSchema = SchemaFactory.createForClass(Car)