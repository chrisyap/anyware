import { newSpecPage } from '@stencil/core/testing';
import { AnywareInput } from './anyware-input';

describe('anyware-input', () => {
  it('renders a native input with the given type and value', async () => {
    const page = await newSpecPage({
      components: [AnywareInput],
      html: `<anyware-input type="email" value="a@b.com"></anyware-input>`,
    });

    const input = page.root!.shadowRoot!.querySelector('input')!;
    expect(input.type).toBe('email');
    expect(input.value).toBe('a@b.com');
  });

  it('associates a label with the input via for/id', async () => {
    const page = await newSpecPage({
      components: [AnywareInput],
      html: `<anyware-input label="Email"></anyware-input>`,
    });

    const label = page.root!.shadowRoot!.querySelector('label')!;
    const input = page.root!.shadowRoot!.querySelector('input')!;
    expect(label.getAttribute('for')).toBe(input.id);
  });

  it('emits anywareInput on keystrokes and updates value', async () => {
    const page = await newSpecPage({
      components: [AnywareInput],
      html: `<anyware-input></anyware-input>`,
    });

    const spy = jest.fn();
    page.root!.addEventListener('anywareInput', spy);

    const input = page.root!.shadowRoot!.querySelector('input')!;
    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    expect(spy).toHaveBeenCalledTimes(1);
    expect((page.rootInstance as AnywareInput).value).toBe('hello');
  });

  it('sets aria-invalid when invalid', async () => {
    const page = await newSpecPage({
      components: [AnywareInput],
      html: `<anyware-input invalid></anyware-input>`,
    });

    const input = page.root!.shadowRoot!.querySelector('input')!;
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
});
