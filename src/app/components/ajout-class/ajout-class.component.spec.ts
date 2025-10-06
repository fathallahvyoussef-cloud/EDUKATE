import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutClassComponent } from './ajout-class.component';

describe('AjoutClassComponent', () => {
  let component: AjoutClassComponent;
  let fixture: ComponentFixture<AjoutClassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AjoutClassComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutClassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
