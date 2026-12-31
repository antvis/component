import { Scrollbar } from '../../../../src/ui/scrollbar';

describe('Scrollbar.setValue', () => {
  it('keeps the value in sync and notifies listeners once per change', () => {
    const bar = new Scrollbar({ style: { value: 0.2, viewportLength: 100, contentLength: 400 } });
    bar.connectedCallback();
    const scroll = jest.fn();
    const change = jest.fn();
    bar.addEventListener('scroll', scroll);
    bar.addEventListener('valuechange', change);

    bar.setValue(0.5);
    expect(bar.getValue()).toBe(0.5);
    expect(scroll.mock.calls[0][0].detail).toEqual({ oldValue: 0.2, value: 0.5 });
    expect(change.mock.calls[0][0].detail).toEqual({ oldValue: 0.2, value: 0.5 });

    bar.setValue(0.5);
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(change).toHaveBeenCalledTimes(1);
  });

  it('clamps the stored value and uses it as the next old value', () => {
    const bar = new Scrollbar({ style: { viewportLength: 100, contentLength: 400 } });
    bar.connectedCallback();
    const change = jest.fn();
    bar.addEventListener('valuechange', change);
    bar.setValue(2);
    expect(bar.getValue()).toBe(1);
    bar.setValue(-1);
    expect(bar.getValue()).toBe(0);
    expect(change.mock.calls[1][0].detail).toEqual({ oldValue: 1, value: 0 });
  });
});
