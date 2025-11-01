import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subject, debounceTime } from 'rxjs';
import { CartService } from '../../../features/carts/services/cart.service';

@Component({
  selector: 'bajaj-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  searchQuery: string = '';
  private _router = inject(Router);
  private searchSubject = new Subject<string>();
  private _cart = inject(CartService);

  ngOnInit() {
    // Debounce search input to avoid too many API calls
    this.searchSubject.pipe(debounceTime(500)).subscribe((query) => {
      if (query.trim()) {
        this._router.navigate(['/products'], { queryParams: { keyword: query } });
      }
    });
  }

  // ✅ Check if user is logged in
  protected get isLoggedIn(): boolean {
    return !!localStorage.getItem('token') ||
           !!localStorage.getItem('jwtToken') ||
           !!localStorage.getItem('authToken');
  }

  // ✅ Calculate total cart items
  protected get cartCount(): number {
    const list = this._cart?.items || ([] as any[]);
    return list.reduce((s: number, i: any) => s + (i?.quantity || 0), 0);
  }

  // ✅ Show orders only if logged in and hasOrders flag present
  protected get showOrders(): boolean {
    return this.isLoggedIn && !!localStorage.getItem('hasOrders');
  }

  // ✅ Check if user is admin (reads from localStorage.user.role)
  protected get isAdmin(): boolean {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      return user?.role === 'admin';
    } catch {
      return false;
    }
  }

  // ✅ Search logic with debounce
  onSearch(event?: Event) {
    if (event) {
      this.searchSubject.next(this.searchQuery);
    } else {
      const q = (this.searchQuery || '').trim();
      this._router.navigate(['/products'], { queryParams: q ? { keyword: q } : {} });
    }
  }

  // ✅ Clear search
  clearSearch(): void {
    this.searchQuery = '';
    this._router.navigate(['/products'], { queryParams: {} });
  }

  // ✅ Toggle sidebar
  toggleSidebar(): void {
    try {
      window.dispatchEvent(new CustomEvent('toggleSidebar'));
    } catch {}
  }

  // ✅ Logout and clear all stored data
  logout(): void {
    localStorage.clear();
    this._router.navigate(['/home']);
  }
}
