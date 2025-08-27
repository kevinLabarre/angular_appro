import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountPrimengPage } from './account-primeng-page';

describe('AccountPrimengPage', () => {
  let component: AccountPrimengPage;
  let fixture: ComponentFixture<AccountPrimengPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountPrimengPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountPrimengPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
