import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClipListView } from './clip-list-view';

describe('ClipListView', () => {
  let component: ClipListView;
  let fixture: ComponentFixture<ClipListView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClipListView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClipListView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
