import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FragranceSectionComponent } from './fragrance-section.component';

describe('FragranceSectionComponent', () => {
  let component: FragranceSectionComponent;
  let fixture: ComponentFixture<FragranceSectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FragranceSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FragranceSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
