/**
 * Defines the information of an insurance policy.
 */
export interface InsurancePolicy {
  name: string;
  address: string;
  StartDate: Date;
  EndDate: Date;
  TypeInsurance: string;
  state: boolean;
  price: number;
}

/**
 * Represents an insurance policy and its business rules.
 */
export class Insurance implements InsurancePolicy {
  readonly name: string;
  readonly address: string;
  readonly StartDate: Date;
  readonly EndDate: Date;
  readonly TypeInsurance: string;

  private _state: boolean;
  private _price: number;

  constructor(
    name: string,
    address: string,
    StartDate: Date,
    EndDate: Date,
    TypeInsurance: string,
    state: boolean,
    price: number,
  ) {
    if (price <= 0) {
      throw new Error('Insurance price must be greater than zero');
    }

    if (EndDate <= StartDate) {
      throw new Error('End date must be after start date');
    }

    this.name = name;
    this.address = address;
    this.StartDate = StartDate;
    this.EndDate = EndDate;
    this.TypeInsurance = TypeInsurance;
    this._state = state;
    this._price = price;
  }

  /**
   * Gets the insurance status.
   */
  get state(): boolean {
    return this._state;
  }

  /**
   * Gets the insurance price.
   */
  get price(): number {
    return this._price;
  }

  /**
   * Calculates the discount based on insurance type.
   */
  calculateDiscount(): number {
    switch (this.TypeInsurance) {
      case 'Insurance-car':
        return this._price * 0.1;

      case 'Insurance-health':
        return this._price * 0.15;

      case 'Insurance-home':
        return this._price * 0.05;

      default:
        return 0;
    }
  }

  /**
   * Calculates the final insurance price.
   */
  calculateFinalPrice(): number {
    return this._price - this.calculateDiscount();
  }
}
