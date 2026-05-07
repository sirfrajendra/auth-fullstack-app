import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

type User = {
  id: number;
  username: string;
  password: string;
  role: string;
};

@Injectable()
export class UsersService {
  private users: User[] = [];

  async create(username: string, password: string, role: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      id: Date.now(),
      username,
      password: hashedPassword,
      role,
    };

    this.users.push(user);

    return user;
  }

  async findByUsername(username: string) {
    return this.users.find((user) => user.username === username);
  }
}
