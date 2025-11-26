import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @Public()
  async register(
    @Body()
    data: RegisterDto,
  ) {
    return this.authService.register(data);
  }

  @Post('login')
  @Public()
  async login(@Body() data: { studentId: string; password: string }) {
    return this.authService.login(data.studentId, data.password);
  }
}
