import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {

    constructor(private readonly userService: UserService){}

    registerUser(dto:RegisterDto) {
        return this.userService.createUser(dto);
    }
}
