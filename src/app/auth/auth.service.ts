import { Injectable } from '@angular/core';

interface RegisteredUser {
  nombre: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly usersKey = 'registeredUsers';
  private readonly demoEmail = 'chigua@gmail.com';
  private readonly demoPassword = 'chigua23';

  register(user: RegisteredUser): boolean {
    const email = user.email.trim().toLowerCase();
    const users = this.getUsers();

    if (email === this.demoEmail || users.some(registeredUser => registeredUser.email === email)) {
      return false;
    }

    users.push({ ...user, email });
    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== this.demoEmail || password !== this.demoPassword) {
      return false;
    }

    sessionStorage.setItem('login', 'true');
    return true;
  }

  private getUsers(): RegisteredUser[] {
    const storedUsers = localStorage.getItem(this.usersKey);
    if (!storedUsers) {
      return [];
    }

    const users: unknown = JSON.parse(storedUsers);
    if (!Array.isArray(users) || !users.every(this.isRegisteredUser)) {
      throw new Error('Los datos de usuarios guardados no tienen un formato válido.');
    }

    return users;
  }

  private isRegisteredUser(user: unknown): user is RegisteredUser {
    if (typeof user !== 'object' || user === null) {
      return false;
    }

    const candidate = user as Record<string, unknown>;
    return typeof candidate['nombre'] === 'string'
      && typeof candidate['email'] === 'string'
      && typeof candidate['password'] === 'string';
  }
}
