import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClipGenerationInterface } from './clip-generation-interface';

describe('ClipGenerationInterface', () => {
  let component: ClipGenerationInterface;
  let fixture: ComponentFixture<ClipGenerationInterface>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClipGenerationInterface]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClipGenerationInterface);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
