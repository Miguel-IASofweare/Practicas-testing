import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { InsuranceS } from './insurance-s';
import { InsuranceApi } from '../services/insurance-api';

describe('InsuranceS', () => {
  let component: InsuranceS;
  let fixture: ComponentFixture<InsuranceS>;

  const mockUsers = [
    {
      id: 1,
      name: 'Miguel',
      email: 'miguel@example.com',
    },
  ];

  const mockInsuranceApi = {
    getUsers: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    mockInsuranceApi.getUsers.mockResolvedValue(mockUsers);

    await TestBed.configureTestingModule({
      imports: [InsuranceS],
      providers: [
        {
          provide: InsuranceApi,
          useValue: mockInsuranceApi,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(InsuranceS);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load users successfully', async () => {
    fixture.detectChanges();

    await fixture.whenStable();
    fixture.detectChanges();

    expect(mockInsuranceApi.getUsers).toHaveBeenCalledTimes(1);

    expect(component.users).toEqual(mockUsers);

    expect(component.loading).toBe(false);

    expect(component.error).toBe('');
  });

  it('should display users in HTML', async () => {
    fixture.detectChanges();

    await fixture.whenStable();

    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();

    const html: HTMLElement = fixture.nativeElement;

    expect(html.textContent).toContain('Miguel');
    expect(html.textContent).toContain('miguel@example.com');
  });

  it('should display an error when API fails', async () => {
    mockInsuranceApi.getUsers.mockRejectedValue(new Error('API unavailable'));

    fixture.detectChanges();

    await fixture.whenStable();

    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();

    const html: HTMLElement = fixture.nativeElement;

    expect(component.error).toBe('Error loading users');
    expect(component.loading).toBe(false);

    expect(html.textContent).toContain('Error loading users');
  });
});
