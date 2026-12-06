import { Injectable } from '@angular/core';
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}
type CurrentUser = Omit<User, 'password'>;
@Injectable({
  providedIn: 'root'
})
export class Auth {
  private users: User[] = [];
  private currentUser: User | null = null;
  private readonly USERS_KEY = 'amazon_users';
  private readonly SESSION_KEY = 'amazon_current_user';
  constructor() {
    this.loadUsers();
    this.restoreSession();
  }
  private loadUsers(): void {
    const savedUsers = localStorage.getItem(this.USERS_KEY);
    if (savedUsers) {
      try {
        this.users = JSON.parse(savedUsers);
      } catch {
        this.users = [];
      }
    }
    if (this.users.length === 0) {
      this.users = [
        {
          id: 1,
          name: 'Admin',
          email: 'admin@gmail.com',
          password: 'admin123',
          role: 'admin'
        }
      ];
      this.saveUsers();
    }
  }
  private saveUsers(): void {
    localStorage.setItem(
      this.USERS_KEY,
      JSON.stringify(this.users)
    );
  }
  private restoreSession(): void {
    const savedId = localStorage.getItem(this.SESSION_KEY);
    if (savedId) {
      this.currentUser =
        this.users.find(user => user.id === Number(savedId)) ?? null;
    }
  }
  register(name: string, email: string, password: string): boolean {
    email = email.trim().toLowerCase();

    const existingUser = this.users.find(
      user => user.email === email
    );
    if (existingUser) {
      return false;
    }
    const newUser: User = {
      id: Date.now(),
      name: name.trim(),
      email,
      password,
      role: 'user'
    };
    this.users.push(newUser);
    this.saveUsers();
    return true;
  }
  login(email: string, password: string): boolean {
    email = email.trim().toLowerCase();
    const user = this.users.find(
      user => user.email === email && user.password === password
    );
    if (!user) {
      return false;
    }
    this.currentUser = user;
    localStorage.setItem(
      this.SESSION_KEY,
      String(user.id)
    );
    return true;
  }
  getCurrentUser(): CurrentUser | null {
    if (!this.currentUser) {
      return null;
    }
    const { password, ...safeUser } = this.currentUser;
    return safeUser;
  }
  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
  isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }
  logout(): void {
    this.currentUser = null;
    localStorage.removeItem(this.SESSION_KEY);
  }
  resetPassword(email: string, newPassword: string): boolean {
    email = email.trim().toLowerCase();

    const user = this.users.find(
      user => user.email === email
    );
    if (!user) {
      return false;
    }
    user.password = newPassword;
    this.saveUsers();
    return true;
  }
}