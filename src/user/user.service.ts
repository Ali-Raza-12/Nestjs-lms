import { Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/register.dto';

@Injectable()
export class UserService {
    createUser(dto: RegisterDto) {
        console.log("User data", dto);
    }
}
