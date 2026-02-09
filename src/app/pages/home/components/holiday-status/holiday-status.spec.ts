import { TestBed } from '@angular/core/testing';
import { HolidayStatus } from './holiday-status';

describe('HolidayStatus', () => {
  const RealDate = Date;
  const realFetch = window.fetch;

  function mockDate(iso: string) {
    (globalThis as any).Date = class extends RealDate {
      constructor(...args: any[]) {
        if (args.length === 0) super(iso);
        else super(...(args as [any, any]));
      }
      static override now() {
        return new RealDate(iso).getTime();
      }
    } as unknown as DateConstructor;
  }

  function resetDate() {
    (globalThis as any).Date = RealDate;
  }

  afterEach(() => {
    resetDate();
    window.fetch = realFetch;
  });

  async function createWithFetchResponse(holidays: any[]) {
    spyOn(window, 'fetch').and.returnValue(
      Promise.resolve({
        json: () => Promise.resolve({ holidays }),
      } as any)
    );
    await TestBed.configureTestingModule({
      imports: [HolidayStatus],
    }).compileComponents();

    const fixture = TestBed.createComponent(HolidayStatus);
    const comp = fixture.componentInstance as any;
    await fixture.whenStable();
    return { fixture, comp };
  }

  it('shows WORKING when not weekend and not a holiday', async () => {
    mockDate('2026-02-09T00:00:00Z'); // Monday UTC
    const { comp } = await createWithFetchResponse([]);
    expect(comp.uiConfig().text).toBe('Today is a Working day in India');
    expect(comp.uiConfig().colorClass).toBe('text-green');
  });

  it('shows WEEKEND on weekend (highest priority)', async () => {
    mockDate('2026-02-07T00:00:00Z'); // Saturday UTC
    const { comp } = await createWithFetchResponse([]);
    expect(comp.uiConfig().text).toBe('Today is a Weekend');
    expect(comp.uiConfig().colorClass).toBe('text-red');
  });

  it('shows HOLIDAY when today matches a holiday (and not overridden by weekend)', async () => {
    mockDate('2026-02-10T00:00:00Z'); // fixed weekday UTC
    const holidays = [
      { name: 'Test Holiday', date: '2026-02-10', type: 'National', weekday: 'Tuesday' },
    ];
    const { comp } = await createWithFetchResponse(holidays);
    expect(comp.uiConfig().text).toBe('Today is a Holiday in India');
    expect(comp.uiConfig().colorClass).toBe('text-yellow');
  });

  it('shows WEEKEND when holiday falls on weekend (weekend has highest priority)', async () => {
    mockDate('2026-08-15T00:00:00Z'); // Saturday UTC (Independence Day)
    const holidays = [
      { name: 'Independence Day', date: '2026-08-15', type: 'National', weekday: 'Saturday' },
    ];
    const { comp } = await createWithFetchResponse(holidays);
    expect(comp.uiConfig().text).toBe('Today is a Weekend');
    expect(comp.uiConfig().colorClass).toBe('text-red');
  });
});