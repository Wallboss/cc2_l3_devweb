import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvecFooter } from './avec-footer';

describe('AvecFooter', () => {
  let component: AvecFooter;
  let fixture: ComponentFixture<AvecFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvecFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvecFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
