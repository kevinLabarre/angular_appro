import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountListPaginate } from './account-list-paginate';

describe('AccountListPaginate', () => {
  let component: AccountListPaginate;
  let fixture: ComponentFixture<AccountListPaginate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountListPaginate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountListPaginate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
