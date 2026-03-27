import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { Auctions } from './auctions';

describe('Auctions', () => {
  let component: Auctions;
  let fixture: ComponentFixture<Auctions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auctions],
      providers: [provideHttpClient()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Auctions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
