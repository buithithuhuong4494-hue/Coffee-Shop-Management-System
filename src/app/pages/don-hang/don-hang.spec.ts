import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonHangComponent  } from './don-hang';

describe('DonHang', () => {
  let component: DonHangComponent ;
  let fixture: ComponentFixture<DonHangComponent >;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonHangComponent ],
    }).compileComponents();

    fixture = TestBed.createComponent(DonHangComponent );
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
