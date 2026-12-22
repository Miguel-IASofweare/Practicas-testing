import { Component, OnInit, inject } from '@angular/core';
import { User } from '../models/user';
import { InsuranceApi } from '../services/insurance-api';

@Component({
  selector: 'app-insurance-s',
  imports: [],
  templateUrl: './insurance-s.html',
  styleUrl: './insurance-s.scss',
})
export class InsuranceS implements OnInit {
  private readonly insuranceApi = inject(InsuranceApi);

  users: User[] = [];
  loading: boolean = true;
  error: string = '';

  /**
   * Loads users when the component starts.
   */
  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Gets users from the API.
   */
  async loadUsers(): Promise<void> {
    try {
      this.loading = true;
      this.error = '';

      this.users = await this.insuranceApi.getUsers();
    } catch (error) {
      this.error = 'Error loading users';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }
}
