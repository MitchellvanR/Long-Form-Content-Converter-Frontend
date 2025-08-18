import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratingClipsHintView } from './generating-clips-hint-view';

describe('GeneratingClipsHintView', () => {
  let component: GeneratingClipsHintView;
  let fixture: ComponentFixture<GeneratingClipsHintView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneratingClipsHintView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneratingClipsHintView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
