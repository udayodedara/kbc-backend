import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateUserDto } from './dto/createUser.dto';
import { GetUserDto } from './dto/getUser.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(data: CreateUserDto) {
    const user = await this.prisma.user.create({
      data
    });

    return user;
  }

  async getUser(cred: GetUserDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        email: cred.email,
        password: cred.password
      }
    });

    return user;
  }
}
