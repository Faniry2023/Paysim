import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformationOkComponent } from './information-ok.component';

describe('InformationOkComponent', () => {
  let component: InformationOkComponent;
  let fixture: ComponentFixture<InformationOkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformationOkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformationOkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
