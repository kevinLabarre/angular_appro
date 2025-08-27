import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountListPaginateWithEffect } from './account-list-paginate-with-effect';

describe('AccountListPaginateWithEffect', () => {
  let component: AccountListPaginateWithEffect;
  let fixture: ComponentFixture<AccountListPaginateWithEffect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountListPaginateWithEffect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountListPaginateWithEffect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
