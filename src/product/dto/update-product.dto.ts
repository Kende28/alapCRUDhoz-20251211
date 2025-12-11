// import { PartialType } from "@nestjs/mapped-types";
// import { CreateProductDto } from "./create-product.dto";

// export class UpdateProductDto extends PartialType(CreateProductDto){}

// PartialType telepítése: npm install @nestjs/mapped-types

import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateProductDto {
    @IsString()
    @IsOptional()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @IsOptional()
    price: number;

    @IsOptional()
    @IsBoolean()
    visibility
} 
