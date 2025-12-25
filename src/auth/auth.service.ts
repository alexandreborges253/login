import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  private users = [
    { id: 1, email: 'teste@teste.com', password: '123456' },
    { id: 2, email: 'maria@teste.com', password: '123456' },
  ];

  async validateUser(email: string, password: string) {
    const user = this.users.find(
      (u) => u.email === email && u.password === password,
    );
    if (user) {
      return { message: 'Login realizado com sucesso!', user };
    }
    return { message: 'Login ou senha invalidos,' };
  }
}

