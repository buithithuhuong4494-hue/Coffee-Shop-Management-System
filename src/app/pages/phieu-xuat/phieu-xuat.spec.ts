import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhieuXuatComponent  } from './phieu-xuat';

describe('PhieuXuat', () => {
  let component: PhieuXuatComponent ;
  let fixture: ComponentFixture<PhieuXuatComponent >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhieuXuatComponent ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhieuXuatComponent );
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
