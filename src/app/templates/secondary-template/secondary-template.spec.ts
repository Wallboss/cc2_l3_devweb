import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondaryTemplateComponent } from './secondary-template';

describe('SecondaryTemplate', () => {
  let component: SecondaryTemplateComponent;
  let fixture: ComponentFixture<SecondaryTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondaryTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondaryTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
