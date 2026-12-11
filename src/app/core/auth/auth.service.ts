import { Injectable, signal } from '@angular/core';
export type UserRole = 'customer' | 'admin';
export interface SessionUser { email: string; role: UserRole; }
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'cinema-manager-user';
  private readonly userState = signal<SessionUser | null>(this.readUser());
  readonly currentUser = this.userState.asReadonly();
  login(email: string, password: string, role: UserRole): boolean {
    const normalizedEmail = email.trim();
    if (!normalizedEmail || !password.trim()) return false;
    const user: SessionUser = { email: normalizedEmail, role };
    localStorage.setItem(this.storageKey, JSON.stringify(user));
    this.userState.set(user);
    return true;
  }
  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.userState.set(null);
  }
  private readUser(): SessionUser | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (!saved) return null;
      const value = JSON.parse(saved) as Record<string, unknown>;
      if (typeof value['email'] !== 'string') return null;
      if (value['role'] !== 'customer' && value['role'] !== 'admin') return null;
      return { email: value['email'], role: value['role'] };
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }
}