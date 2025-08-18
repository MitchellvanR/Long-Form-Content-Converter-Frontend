import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoClipsHintView } from './no-clips-hint-view';

describe('NoClipsHintView', () => {
  let component: NoClipsHintView;
  let fixture: ComponentFixture<NoClipsHintView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoClipsHintView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoClipsHintView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
