import type { PropsWithChildren } from 'react';
import type { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { ChevronLeftIcon, ChevronRightIcon } from '@udir-design/icons';
import { Button } from '../../../../components/button';

export const CustomHeader = ({
  date,
  decreaseMonth,
  increaseMonth,
  prevMonthButtonDisabled,
  nextMonthButtonDisabled,
}: ReactDatePickerCustomHeaderProps) => (
  <div className="uds-datepicker__header">
    <Button
      variant="tertiary"
      data-size="sm"
      aria-label="Forrige måned"
      onClick={decreaseMonth}
      disabled={prevMonthButtonDisabled}
    >
      <ChevronLeftIcon aria-hidden />
    </Button>
    <span className="uds-datepicker__month-label">
      {date.toLocaleString('nb-NO', { month: 'long', year: 'numeric' })}
    </span>
    <Button
      variant="tertiary"
      data-size="sm"
      aria-label="Neste måned"
      onClick={increaseMonth}
      disabled={nextMonthButtonDisabled}
    >
      <ChevronRightIcon aria-hidden />
    </Button>
  </div>
);

// Replaces react-datepicker's container, which has an English aria-label
export const CustomContainer = ({
  className,
  children,
}: PropsWithChildren<{ className?: string }>) => (
  <div
    className={className}
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Same element as react-datepicker's own container; a `<dialog>` is hidden without `open` and brings its own positioning
    role="dialog"
    aria-modal="true"
    aria-label="Velg dato"
    translate="no"
  >
    {children}
  </div>
);
