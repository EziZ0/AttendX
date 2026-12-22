import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorAlert, LinkButton, SuccessAlert, Text, TextInput } from '@epam/uui';
import { AuthLayout } from './AuthLayout';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Field, SubmitButton, htmlInput } from '../../ui/FormKit';
import { FORGOT_STATES } from '../../screens';
import { BackIcon } from '../../icons';

export function ForgotPassword() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(FORGOT_STATES);
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (state === 'empty') setEmail('');
        else if (state === 'error') setEmail('anna.kowalski.epam.com');
        else setEmail('anna.kowalski@epam.com');
    }, [state]);

    const sent = state === 'sent';
    const error = state === 'error' ? 'This does not look like an email address. Check for a missing @.' : undefined;

    return (
        <AuthLayout title="Forgot your password?" subtitle={ sent ? undefined : 'Enter your work email and we will send you a link to reset it.' }>
            <form className="form" onSubmit={ (e) => e.preventDefault() } noValidate>
                {state === 'server' && (
                    <ErrorAlert actions={ [{ name: 'TRY AGAIN', action: () => setState('filled') }] }>
                        <Text size="none" fontSize="14" lineHeight="18">We could not send the email. Please try again.</Text>
                    </ErrorAlert>
                )}
                {sent && (
                    <SuccessAlert>
                        <Text size="none" fontSize="14" lineHeight="18">If an account exists for {email}, a reset link is on its way. It expires in 30 minutes.</Text>
                    </SuccessAlert>
                )}
                {!sent && (
                    <>
                        <Field label="Work email" htmlFor="forgot-email" required error={ error } hint="We never confirm whether an address is registered.">
                            <TextInput id="forgot-email" size="42" value={ email } onValueChange={ (x) => setEmail(x ?? '') } placeholder="name@epam.com" isInvalid={ !!error } isDisabled={ state === 'sending' } renderInput={ htmlInput({ type: 'email', autoComplete: 'username' }) } />
                        </Field>
                        <SubmitButton pending={ state === 'sending' } caption="Send reset link" pendingCaption="Sending..." width="100%" onClick={ () => setState('sent') } />
                    </>
                )}
                {sent && <SubmitButton caption="Resend email" width="100%" onClick={ () => setState('sending') } />}
                <LinkButton icon={ BackIcon } caption="Back to sign in" onClick={ () => navigate('/auth/sign-in') } />
            </form>
            <DemoBar options={ FORGOT_STATES } value={ state } onChange={ setState } />
        </AuthLayout>
    );
}
