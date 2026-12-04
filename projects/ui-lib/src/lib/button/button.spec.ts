import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the provided label', async () => {
    fixture.componentRef.setInput('label', 'Guardar');
    await fixture.whenStable();

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(boton.textContent?.trim()).toBe('Guardar');
  });

  it('should emit clicked when enabled', () => {
    let emitido = false;

    component.clicked.subscribe(() => {
      emitido = true;
    });

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    boton.click();

    expect(emitido).toBe(true);
  });

  it('should not emit clicked when disabled', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    let emitido = false;

    component.clicked.subscribe(() => {
      emitido = true;
    });

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    boton.click();

    expect(boton.disabled).toBe(true);
    expect(emitido).toBe(false);
  });

  it('should prevent interaction while loading', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    let emitido = false;

    component.clicked.subscribe(() => {
      emitido = true;
    });

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    boton.click();

    expect(boton.disabled).toBe(true);
    expect(emitido).toBe(false);
    expect(boton.textContent?.trim()).toBe('Cargando...');
  });

  it('should display the spinner only while loading', async () => {
    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(boton.querySelector('.animate-spin')).toBeNull();

    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    expect(boton.querySelector('.animate-spin')).not.toBeNull();
  });

});
