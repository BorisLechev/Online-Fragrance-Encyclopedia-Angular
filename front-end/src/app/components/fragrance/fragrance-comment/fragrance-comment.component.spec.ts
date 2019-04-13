import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FragranceCommentComponent } from './fragrance-comment.component';

describe('FragranceCommentComponent', () => {
  let component: FragranceCommentComponent;
  let fixture: ComponentFixture<FragranceCommentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FragranceCommentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FragranceCommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
