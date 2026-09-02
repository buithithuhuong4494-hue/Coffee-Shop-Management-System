import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DanhMucThucUong } from './danh-muc-thuc-uong';

describe('DanhMucThucUong', () => {
  let component: DanhMucThucUong;
  let fixture: ComponentFixture<DanhMucThucUong>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DanhMucThucUong],
    }).compileComponents();

    fixture = TestBed.createComponent(DanhMucThucUong);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
