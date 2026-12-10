import cl from 'clsx/lite';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { useStyleProperties } from '../../utilities/useStyleProperties';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';
import './footer.css';
import { Logo } from '../logo';

// The footer has a fixed accent color.
export type FooterProps = WithoutDataAttributes<
  HTMLAttributes<HTMLElement>,
  'data-color'
> &
  DataSizeProps & {
    /**
     * The maximum width of the footer content.
     * Can be any valid CSS width value, e.g. `1280px`, `100%`, etc.
     * Should be the same as for header content.
     * @default '80rem'
     * @deprecated Set `--udsc-footer-max-width` in your CSS instead. This prop is applied after
     * hydration, so server-rendered pages show the default width until then.
     */
    maxWidth?: string;
    /**
     * Changes the logo variant. Options are `default` and `pride`.
     * @default 'default'
     */
    variant?: 'default' | 'pride';
  };

export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer(
  // oxlint-disable-next-line typescript/no-deprecated -- Still supported until it is removed
  { children, className, maxWidth, variant = 'default', ...rest },
  forwardedRef,
) {
  const ref = useStyleProperties(forwardedRef, {
    '--udsc-footer-max-width': maxWidth,
  });

  return (
    <footer className={cl(`uds-footer`, className)} ref={ref} {...rest}>
      <div>
        {children}
        <a href="https://udir.no" className="uds-footer__logo">
          <Logo variant={variant} />
        </a>
      </div>
    </footer>
  );
});
