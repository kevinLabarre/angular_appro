import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsDemoPage } from './rxjs-demo-page';

describe('RxjsDemoPage', () => {
  let component: RxjsDemoPage;
  let fixture: ComponentFixture<RxjsDemoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemoPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsDemoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
