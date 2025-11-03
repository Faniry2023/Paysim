import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeUrlComponent } from './liste-url.component';

describe('ListeUrlComponent', () => {
  let component: ListeUrlComponent;
  let fixture: ComponentFixture<ListeUrlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeUrlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeUrlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
