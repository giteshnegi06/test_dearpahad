let lift = 0;
let place: HTMLElement | null = null;

const apply = () => place?.style.setProperty("--cart-lift", `${lift}px`);

/**
 * Moves the floating cart button by this many pixels, see FooterBar.tsx. The value goes straight to the
 * button: on <html> it would make the browser restyle the whole page in the middle of scrolling.
 */
export function liftCart(pixels: number) {
  lift = pixels;
  apply();
}

/** Ref for the box around the button, which comes and goes with the first and last product. */
export function cartPlace(element: HTMLElement | null) {
  place = element;
  apply();
}
