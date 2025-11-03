import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SigingComponent } from './siging.component';

describe('SigingComponent', () => {
  let component: SigingComponent;
  let fixture: ComponentFixture<SigingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SigingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SigingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
