import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Checkbox, ErrorAlert, LinkButton, Text, TextInput, WarningAlert } from '@epam/uui';
import { AuthLayout } from './AuthLayout';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Field, SubmitButton, htmlInput } from '../../ui/FormKit';
import { SIGN_IN_STATES } from '../../screens';
import { EyeIcon, EyeOffIcon } from '../../icons';

export function SignIn() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(SIGN_IN_STATES);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);

    // Each prototype state seeds realistic field values.
    useEffect(() => {
        if (state === 'empty') { setEmail(''); setPassword(''); }
        else if (state === 'errors') { setEmail('anna.kowalski@'); setPassword(''); }
        else { setEmail('anna.kowalski@epam.com'); setPassword('correct-horse-9'); }
    }, [state]);

    const submitting = state === 'submitting';
    const emailError = state === 'errors' ? 'Enter a valid email address, for example name@epam.com.' : undefined;
    const passwordError = state === 'errors' ? 'Enter your password.' : undefined;

    return (
        <AuthLayout title="Sign in" subtitle="Use your EPAM account to continue.">
            <form className="form" onSubmit={ (e) => e.preventDefault() } noValidate aria-describedby="signin-alert">
                <div id="signin-alert" className="form__alerts">
                    {state === 'wrong' && (
                        <ErrorAlert>
                            <Text size="none" fontSize="14" lineHeight="18">The email or password is incorrect. You have 2 attempts left before your account is locked.</Text>
                        </ErrorAlert>
                    )}
                    {state === 'locked' && (
                        <WarningAlert actions={ [{ name: 'RESET PASSWORD', action: () => navigate('/auth/forgot') }] }>
                            <Text size="none" fontSize="14" lineHeight="18">Your account is locked for 15 minutes after too many failed attempts.</Text>
                        </WarningAlert>
                    )}
                    {state === 'server' && (
                        <ErrorAlert actions={ [{ name: 'TRY AGAIN', action: () => setState('filled' as never) }] }>
                            <Text size="none" fontSize="14" lineHeight="18">We could not reach the sign-in service. Please try again in a moment.</Text>
                        </ErrorAlert>
                    )}
                </div>

                <Field label="Work email" htmlFor="email" required error={ emailError }>
                    <TextInput id="email" size="42" value={ email } onValueChange={ (x) => setEmail(x ?? '') } placeholder="name@epam.com" isInvalid={ !!emailError } isDisabled={ submitting || state === 'locked' } renderInput={ htmlInput({ type: 'email', autoComplete: 'username' }) } />
                </Field>

                <Field label="Password" htmlFor="password" required error={ passwordError }>
                    <TextInput
                        id="password"
                        size="42"
                        value={ password }
                        onValueChange={ (x) => setPassword(x ?? '') }
                        placeholder="Enter your password"
                        isInvalid={ !!passwordError }
                        isDisabled={ submitting || state === 'locked' }
                        icon={ showPassword ? EyeOffIcon : EyeIcon }
                        iconPosition="right"
                        onIconClick={ () => setShowPassword((s) => !s) }
                        renderInput={ htmlInput({ type: showPassword ? 'text' : 'password', autoComplete: 'current-password' }) }
                    />
                </Field>

                <div className="form__row">
                    <Checkbox label="Remember me" value={ remember } onValueChange={ setRemember } isDisabled={ submitting } />
                    <LinkButton caption="Forgot password?" onClick={ () => navigate('/auth/forgot') } />
                </div>

                <SubmitButton pending={ submitting } caption="Sign in" pendingCaption="Signing in..." width="100%" isDisabled={ state === 'locked' } onClick={ () => navigate('/host') } />

                <div className="divider-text"><span>or</span></div>
                <Button caption="Continue with EPAM SSO" fill="outline" color="secondary" size="42" isDisabled={ submitting } onClick={ () => navigate('/auth/sso') } rawProps={ { style: { width: '100%' } } } />
                <Text size="none" fontSize="12" lineHeight="18" color="tertiary" cx="auth__legal">By signing in you agree to the acceptable use policy.</Text>
            </form>
            <DemoBar options={ SIGN_IN_STATES } value={ state } onChange={ setState } />
        </AuthLayout>
    );
}
