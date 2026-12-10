import type { DSFieldElement } from '@digdir/designsystemet-web';
import cl from 'clsx/lite';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { forwardRef } from 'react';
import { UploadIcon } from '@udir-design/icons';
import { Button } from '../button';
import type { DataSizeProps, WithoutDataAttributes } from '../dataAttributes';
import { Field } from '../field';
import type { InputProps } from '../input';
import { Label } from '../typography/label';
import { ValidationMessage } from '../typography/validationMessage';
import './fileUpload.css';
import { markAttached } from './attached';
import { useFileInput } from './useFileInput';

type InputProps_ = Omit<
  InputProps,
  | 'prefix'
  | 'className'
  | 'style'
  | 'tabIndex'
  | 'data-color'
  | 'type'
  | 'data-size'
>;

// The trigger and dropzone have fixed neutral colors.
export type FileUploadProps = WithoutDataAttributes<
  HTMLAttributes<DSFieldElement>,
  'data-color'
> &
  DataSizeProps & {
    /**
     * Label
     */
    label?: ReactNode;
    /**
     * Description
     */
    description?: ReactNode;
    /**
     * Error message for field
     */
    error?: ReactNode;
    /**
     * Props for the input field.
     *
     * Note: `style` and `tabIndex` are always set by the component, and
     * `aria-label` is ignored when there is a `label`.
     */
    inputProps?: InputProps_;
    /**
     * The files that will be submitted, so the file input reports them. Leave out
     * files with an error, and files you only have metadata for, such as files
     * already stored on the server.
     */
    files?: File[];
    /**
     *  Specify which variant of
     *  the button to use
     *  @default 'secondary'
     */
    variant?: 'primary' | 'secondary';
  };

export const FileUploadTrigger = forwardRef<DSFieldElement, FileUploadProps>(
  function FileUploadTrigger(
    {
      className,
      'data-size': size,
      label,
      error,
      description,
      variant = 'secondary',
      inputProps,
      files,
      ...rest
    },
    ref,
  ) {
    // `getInputProps()` returns a `ref` that `react-dropzone` needs in order to
    // open the file dialog programmatically. It is not part of `InputProps`.
    const inputRef = useFileInput(
      files,
      (inputProps as { ref?: Ref<HTMLInputElement> } | undefined)?.ref,
    );

    return (
      <Field
        className={cl('uds-file-upload', className)}
        data-size={size}
        ref={ref}
        {...rest}
      >
        {!!label && <Label>{label}</Label>}
        {!!description && <Field.Description>{description}</Field.Description>}
        {/* The input covers the button and is the only focusable control here,
            so `ds-field` can wire the label, description and error message to
            it. The button is presentational. `style` and `tabIndex` are
            overridden so the input keeps covering the button and stays in the
            tab order; if it left the tab order there would be no tab stop here
            at all. `aria-label` is dropped when there is a `label`, so it
            cannot silently replace the accessible name. */}
        <span className="uds-file-upload__trigger">
          <Button asChild variant={variant}>
            {/* `aria-disabled` is Designsystemet's styling hook for the disabled
                look, and also suppresses its hover and active styles. It has no
                effect in the accessibility tree on a span without a role. */}
            <span
              aria-disabled={
                (inputProps?.readOnly ?? inputProps?.disabled) || undefined
              }
            >
              <UploadIcon aria-hidden />
              {/* Text in css */}
            </span>
          </Button>
          <input
            type="file"
            className="ds-input"
            {...inputProps}
            ref={inputRef}
            onChange={(e) => {
              markAttached(e.currentTarget);
              inputProps?.onChange?.(e);
              if (files) return;
              // Without `files` the input cannot be kept accurate, so keep it
              // empty rather than letting assistive technology announce a stale
              // selection. Deferred to a microtask so `onChange` handlers
              // further up the tree still see `event.target.files` while this
              // event is being dispatched.
              const input = e.currentTarget;
              queueMicrotask(() => {
                input.value = '';
              });
            }}
            onClick={(e) => {
              if (inputProps?.readOnly) {
                e.preventDefault();
              }
              inputProps?.onClick?.(e);
            }}
            aria-label={label ? undefined : inputProps?.['aria-label']}
            // oxlint-disable-next-line react/forbid-dom-props -- Removes the inline style from `getInputProps()`
            style={undefined}
            tabIndex={undefined}
          />
        </span>
        {!!error && <ValidationMessage>{error}</ValidationMessage>}
      </Field>
    );
  },
);
