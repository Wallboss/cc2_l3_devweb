import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SansFooter } from './sans-footer';

describe('SansFooter', () => {
  let component: SansFooter;
  let fixture: ComponentFixture<SansFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SansFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SansFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
