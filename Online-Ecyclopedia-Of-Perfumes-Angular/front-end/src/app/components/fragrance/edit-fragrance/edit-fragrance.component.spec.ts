import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFragranceComponent } from './edit-fragrance.component';

describe('EditFragranceComponent', () => {
  let component: EditFragranceComponent;
  let fixture: ComponentFixture<EditFragranceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditFragranceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditFragranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
