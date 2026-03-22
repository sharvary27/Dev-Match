import { Controller, Get, Query, Param, Body, Post, Put } from '@nestjs/common';
import { CreateProfileDTO } from './dto/create-profile.dto';
import { UpdateProfileDTO } from './dto/update-profile.dto';

@Controller('profiles')
export class ProfilesController {

    @Get()
    findAll(@Query('location') location : string){
        return [{location}];
    }

    @Get(':id')
    findOne(@Param('id') id:string){
        return {id};
    }

    @Post()
    create(@Body() createProfileDTO : CreateProfileDTO){
        return {
            name : createProfileDTO.name,
            description : createProfileDTO.description
        }
    }

    @Put(':id')
    update(
        @Param('id') id : string,
        @Body() updateProfileDTO : UpdateProfileDTO){
        return {
            id,
            ...updateProfileDTO
        }
    }
}
