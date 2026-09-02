import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NguyenLieuComponent } from './nguyen-lieu';

describe('NguyenLieu', () => {
  let component: NguyenLieuComponent;
  let fixture: ComponentFixture<NguyenLieuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NguyenLieuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NguyenLieuComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
