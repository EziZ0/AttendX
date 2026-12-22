import React from 'react';
import { Button, LabeledInput, Spinner } from '@epam/uui';
import type { IRenderInputProps } from '@epam/uui-components';

/** Sets native input attributes (type, autoComplete) through UUI's supported renderInput hook. */
export const htmlInput = (attrs: React.InputHTMLAttributes<HTMLInputElement>) => (p: IRenderInputProps) => <input { ...p } { ...attrs } />;

interface FieldProps {
    label: string;
    htmlFor?: string;
    error?: string;
    hint?: string;
    required?: boolean;
    optional?: boolean;
    info?: string;
    children: React.ReactNode;
}

/**
 * LabeledInput wrapper. Follows the UUI validation guideline: the error replaces the
 * helper text and is shown directly under the field.
 */
export function Field({ label, htmlFor, error, hint, required, optional, info, children }: FieldProps) {
    return (
        <LabeledInput
            label={ label }
            htmlFor={ htmlFor }
            isInvalid={ !!error }
            validationMessage={ error }
            footnote={ error ? undefined : hint }
            isRequired={ required }
            isOptional={ optional }
            info={ info }
        >
            {children}
        </LabeledInput>
    );
}

/** Primary action that switches to a disabled, spinner-bearing button while a request is pending. */
export function SubmitButton({ pending, caption, pendingCaption, onClick, isDisabled, width }: {
    pending?: boolean;
    caption: string;
    pendingCaption?: string;
    onClick?: () => void;
    isDisabled?: boolean;
    width?: number | string;
}) {
    if (pending) {
        return (
            <Button
                caption={ <span className="pending-caption"><span className="pending-caption__spinner"><Spinner /></span>{pendingCaption ?? 'Saving...'}</span> }
                isDisabled
                rawProps={ { 'aria-busy': true, style: width ? { width } : undefined } }
            />
        );
    }
    return <Button caption={ caption } color="primary" onClick={ onClick } isDisabled={ isDisabled } rawProps={ width ? { style: { width } } : undefined } />;
}

export function FormActions({ children, align = 'end' }: { children: React.ReactNode; align?: 'start' | 'end' | 'between' }) {
    return <div className={ `form-actions form-actions--${align}` }>{children}</div>;
}
