import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import helmet from 'helmet'
import cookieParser from 'cookie-parser';

import rateLimit from "express-rate-limit";
import { ValidationPipe } from "@nestjs/common";


// this is how you make the function in nestJS
async function Bootstrap(){
    const app = await NestFactory.create(AppModule);

    app.use(helmet());
    app.enableCors({ orgin : true, Credential: true});
    app.use(cookieParser());

    app.use(
      rateLimit({
        windowMs: 15 * 60 * 1000 ,// 15 minutes.
        max : 100, // limit each Ip to 100 request per windowMs
      })
    )
    app.useGlobalPipes(new ValidationPipe({whitelist : true, transform: true}))
    await app.listen(3000);
}
Bootstrap()