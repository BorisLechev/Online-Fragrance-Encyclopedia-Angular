import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFragranceComponent } from './create-fragrance.component';

describe('CreateFragranceComponent', () => {
  let component: CreateFragranceComponent;
  let fixture: ComponentFixture<CreateFragranceComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateFragranceComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateFragranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
