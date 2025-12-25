import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name:'teste', email: 'teste@teste.com' },
    { id: 2, name: 'Maria', email: 'maria@teste.com' }
    
  ];

  findAll() {
    return this.users;
  }
}

