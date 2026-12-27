import { useRef, type ReactNode } from 'react';

/** Horizontal tab row. Trackpad and touch pan it; a mouse drag scrolls without activating a tab. */
export default function ScrollNav({
  label,
  children,
  wrap = false,
}: {
  label: string;
  children: ReactNode;
  wrap?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  function onPointerDown(event: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || event.button !== 0) return;
    const startX = event.clientX;
    const startScroll = el.scrollLeft;
    let dragged = false;

    function onMove(move: PointerEvent) {
      const dx = move.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      if (dragged) el!.scrollLeft = startScroll - dx;
    }
    function onUp() {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (!dragged) return;
      const stopClick = (click: MouseEvent) => {
        click.preventDefault();
        click.stopPropagation();
        window.removeEventListener('click', stopClick, true);
      };
      window.addEventListener('click', stopClick, true);
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  return (
    <nav
      className={`component-nav ${wrap ? 'component-nav--wrap' : 'component-nav--scroll'}`}
      ref={ref}
      onPointerDown={wrap ? undefined : onPointerDown}
    >
      <span className="component-btn component-btn--back">{label}</span>
      {children}
    </nav>
  );
}
