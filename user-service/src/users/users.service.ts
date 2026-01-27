import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import axios from 'axios';

// Ensure the '@nestjs/common' package is installed by running: npm install @nestjs/common

interface User {
  email: string;
  // Add other properties as needed
}

@Injectable()
export class UsersService {
  constructor(private readonly httpService: HttpService) {}

  async createUser(user: User) {
    // Simulate user creation
    console.log('User created:', user);

    // Call Notification Service => here notification-service running on port 3000 and 'notify' is the route (@Controller('notify'))
    await axios.post('http://localhost:3000/notify', {
      email: user.email,
      message: 'Welcome to our app',
    });

    return {
      message: 'User created successfully',
    };
  }
}
