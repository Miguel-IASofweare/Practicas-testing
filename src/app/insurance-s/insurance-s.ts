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

/**
 * Defines the information of an insurance policy.
 */
interface InsurancePolicy {
  name: string;
  address: string;
  StartDate: Date;
  EndDate: Date;
  TypeInsurance: string;
  state: boolean;
  price: number;
}

/**
 * Represents an insurance policy with its information and price.
 * Implements the InsurancePolicy interface.
 */
export class Insurance implements InsurancePolicy {
  readonly name: string;
  readonly address: string;
  readonly StartDate: Date;
  readonly EndDate: Date;
  readonly TypeInsurance: string;

  private _state: boolean;
  private _price: number;

  /**
   * Creates a new insurance policy.
   *
   * @param name - The insurance company name.
   * @param address - The insurance address.
   * @param StartDate - The start date of the policy.
   * @param EndDate - The end date of the policy.
   * @param TypeInsurance - The type of insurance.
   * @param state - The current status of the policy.
   * @param price - The original insurance price.
   */
  constructor(
    name: string,
    address: string,
    StartDate: Date,
    EndDate: Date,
    TypeInsurance: string,
    state: boolean,
    price: number,
  ) {
    this.name = name;
    this.address = address;
    this.StartDate = StartDate;
    this.EndDate = EndDate;
    this.TypeInsurance = TypeInsurance;
    this._state = state;
    this._price = price;
  }

  /**
   * Gets the current status of the insurance policy.
   *
   * @returns The policy status.
   */
  get state(): boolean {
    return this._state;
  }

  /**
   * Gets the original insurance price.
   *
   * @returns The insurance price.
   */
  get price(): number {
    return this._price;
  }

  /**
   * Calculates a 10% discount on the insurance price.
   *
   * @returns The discount amount.
   */
  calculateDiscount(): number {
    return this._price * 0.1;
  }

  /**
   * Calculates the final price after applying the discount.
   *
   * @returns The final insurance price.
   */
  calculateFinalPrice(): number {
    return this._price - this.calculateDiscount();
  }
}

/**
 * Creates an example insurance policy.
 */
const insurance1 = new Insurance(
  'Ias-industries',
  'carra 0 # 0-0',
  new Date(2026, 11, 12),
  new Date(2027, 11, 12),
  'Insurance-car',
  true,
  50_500_000,
);

/**
 * Displays the name of an insurance policy in the console.
 *
 * @param Insurance_type1 - The insurance policy to display.
 * @returns Nothing.
 */
function view_name(Insurance_type1: InsurancePolicy): void {
  console.log(Insurance_type1.name);
}

/**
 * Displays the insurance policy name.
 */
view_name(insurance1);

/**
 * Displays the insurance information and price calculations.
 */
console.log('Insurance:', insurance1.name);

console.log('Original price:', insurance1.price);

console.log('Discount:', insurance1.calculateDiscount());

console.log('Final price:', insurance1.calculateFinalPrice());
