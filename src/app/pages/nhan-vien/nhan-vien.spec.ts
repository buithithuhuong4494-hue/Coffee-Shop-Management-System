import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NhanVienComponent  } from './nhan-vien';

describe('NhanVienComponent', () => {
  let component: NhanVienComponent;
  let fixture: ComponentFixture<NhanVienComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NhanVienComponent ],
    }).compileComponents();

    fixture = TestBed.createComponent(NhanVienComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
