import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, ProgressBar, SuccessAlert, Text, TextInput, WarningAlert } from '@epam/uui';
import { AuthLayout } from './AuthLayout';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Field, SubmitButton, htmlInput } from '../../ui/FormKit';
import { RESET_STATES } from '../../screens';
import { CheckIcon, CloseIcon } from '../../icons';

const rules = [
    { id: 'len', label: 'At least 12 characters', test: (p: string) => p.length >= 12 },
    { id: 'case', label: 'Upper and lower case letters', test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
    { id: 'num', label: 'At least one number', test: (p: string) => /\d/.test(p) },
    { id: 'sym', label: 'At least one symbol', test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function ResetPassword() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(RESET_STATES);
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    useEffect(() => {
        if (state === 'empty' || state === 'expired') { setPassword(''); setConfirm(''); }
        else if (state === 'weak') { setPassword('meeting1'); setConfirm('meeting1'); }
        else if (state === 'mismatch') { setPassword('Room-Booking#2026'); setConfirm('Room-Booking#2062'); }
        else { setPassword('Room-Booking#2026'); setConfirm('Room-Booking#2026'); }
    }, [state]);

    const passed = rules.filter((r) => r.test(password)).length;
    const strength = password ? (passed / rules.length) * 100 : 0;
    const mismatch = !!confirm && confirm !== password;
    const saving = state === 'saving';

    if (state === 'expired') {
        return (
            <AuthLayout title="This link has expired">
                <div className="form">
                    <WarningAlert actions={ [{ name: 'REQUEST NEW LINK', action: () => navigate('/auth/forgot') }] }>
                        <Text size="none" fontSize="14" lineHeight="18">Reset links are valid for 30 minutes and can be used once.</Text>
                    </WarningAlert>
                    <Button caption="Back to sign in" fill="outline" color="secondary" onClick={ () => navigate('/auth/sign-in') } />
                </div>
                <DemoBar options={ RESET_STATES } value={ state } onChange={ setState } />
            </AuthLayout>
        );
    }

    return (
        <AuthLayout title="Set a new password" subtitle="Choose a password you have not used on this account before.">
            <form className="form" onSubmit={ (e) => e.preventDefault() } noValidate>
                {state === 'success' && (
                    <SuccessAlert actions={ [{ name: 'SIGN IN', action: () => navigate('/auth/sign-in') }] }>
                        <Text size="none" fontSize="14" lineHeight="18">Password updated. You can now sign in.</Text>
                    </SuccessAlert>
                )}
                <Field label="New password" htmlFor="new-password" required error={ state === 'weak' ? 'This password is too easy to guess. Meet every requirement below.' : undefined }>
                    <TextInput id="new-password" size="42" value={ password } onValueChange={ (x) => setPassword(x ?? '') } placeholder="Create a password" isInvalid={ state === 'weak' } isDisabled={ saving || state === 'success' } renderInput={ htmlInput({ type: 'password', autoComplete: 'new-password' }) } />
                </Field>
                <div className="strength">
                    <ProgressBar progress={ strength } hideLabel />
                    <ul className="rules">
                        {rules.map((r) => {
                            const ok = r.test(password);
                            return (
                                <li key={ r.id } className={ ok ? 'rules__item rules__item--ok' : 'rules__item' }>
                                    {ok ? <CheckIcon /> : <CloseIcon />}
                                    <Text size="none" fontSize="12" lineHeight="18" color={ ok ? 'success' : 'secondary' }>{r.label}</Text>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <Field label="Confirm password" htmlFor="confirm-password" required error={ mismatch ? 'The passwords do not match.' : undefined }>
                    <TextInput id="confirm-password" size="42" value={ confirm } onValueChange={ (x) => setConfirm(x ?? '') } placeholder="Repeat the password" isInvalid={ mismatch } isDisabled={ saving || state === 'success' } renderInput={ htmlInput({ type: 'password', autoComplete: 'new-password' }) } />
                </Field>
                <SubmitButton pending={ saving } caption="Update password" pendingCaption="Updating..." width="100%" isDisabled={ state === 'success' } onClick={ () => setState('success') } />
            </form>
            <DemoBar options={ RESET_STATES } value={ state } onChange={ setState } />
        </AuthLayout>
    );
}
