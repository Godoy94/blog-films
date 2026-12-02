import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageComponent } from './message.component';

describe('MessageComponent', () => {
  let component: MessageComponent;
  let fixture: ComponentFixture<MessageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MessageComponent]
    });
    fixture = TestBed.createComponent(MessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a warning and emit when it is closed', () => {
    component.message = 'Olhe aqui';
    component.kind = 'warning';
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Atenção');
    expect(fixture.nativeElement.textContent).toContain('Olhe aqui');

    let closed = false;
    component.closed.subscribe(() => {
      closed = true;
    });
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    expect(closed).toBeTrue();
  });
});
