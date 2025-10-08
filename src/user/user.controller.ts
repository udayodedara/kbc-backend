import {
  Body,
  Controller,
  HttpCode,
  NotFoundException,
  Post
} from '@nestjs/common';
import { CreateUserDto } from './dto/createUser.dto';
import { UserService } from './user.service';
import { GetUserDto } from './dto/getUser.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {
    const newUser = await this.userService.createUser(createUserDto);

    return newUser;
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() getUserDto: GetUserDto) {
    const user = await this.userService.getUser(getUserDto);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
