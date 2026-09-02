import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhieuNhapComponent } from './phieu-nhap';

describe('PhieuNhap', () => {
  let component: PhieuNhapComponent;
  let fixture: ComponentFixture<PhieuNhapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhieuNhapComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PhieuNhapComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
