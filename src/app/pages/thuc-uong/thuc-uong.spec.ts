import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThucUong } from './thuc-uong';

describe('ThucUong', () => {
  let component: ThucUong;
  let fixture: ComponentFixture<ThucUong>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThucUong],
    }).compileComponents();

    fixture = TestBed.createComponent(ThucUong);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
