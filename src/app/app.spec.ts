import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
  });

  it('should render the side menu links in order', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('aside nav a');
    expect([...links].map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Pix', '/'],
      ['Extrato', '/extrato'],
    ]);
  });

  it('should render the transfer form at the base route', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('form')).toBeTruthy();
  });

  it('should render the history at /extrato and mark only its link as current', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/extrato');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('main h1')?.textContent).toBe('Extrato Pix');
    const current = element.querySelectorAll('aside a[aria-current="page"]');
    expect([...current].map((link) => link.textContent)).toEqual(['Extrato']);
  });
});
