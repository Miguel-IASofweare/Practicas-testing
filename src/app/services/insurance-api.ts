import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class InsuranceApi {

  private readonly apiUrl =
    'https://jsonplaceholder.typicode.com/users';

  /**
   * Gets users from the public API.
   *
   * @returns A list of users.
   */
  async getUsers(): Promise<User[]> {

    const response = await fetch(this.apiUrl);

    if (!response.ok) {
      throw new Error('Error fetching users');
    }

    const data: unknown = await response.json();

    if (
      !Array.isArray(data) ||
      !data.every(
        (user) =>
          typeof user === 'object' &&
          user !== null &&
          typeof user.id === 'number' &&
          typeof user.name === 'string' &&
          typeof user.email === 'string'
      )
    ) {
      throw new Error('Invalid API response');
    }

    return data as User[];
  }
}