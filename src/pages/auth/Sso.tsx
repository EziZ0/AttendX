import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, ErrorAlert, Spinner, Text, WarningAlert } from '@epam/uui';
import { AuthLayout } from './AuthLayout';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { SSO_STATES } from '../../screens';

export function Sso() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(SSO_STATES);

    return (
        <AuthLayout title="EPAM single sign-on">
            <div className="form">
                {state === 'redirecting' && (
                    <div className="state state--compact" role="status" aria-live="polite">
                        <div className="spinner-box"><Spinner /></div>
                        <Text size="none" fontSize="16" lineHeight="24" fontWeight="600">Redirecting you to EPAM SSO...</Text>
                        <Text size="none" fontSize="14" lineHeight="18" color="secondary">Keep this tab open. You will return here automatically.</Text>
                        <Button caption="Cancel" fill="outline" color="secondary" onClick={ () => navigate('/auth/sign-in') } />
                    </div>
                )}
                {state === 'failed' && (
                    <>
                        <ErrorAlert actions={ [{ name: 'TRY AGAIN', action: () => setState('redirecting') }] }>
                            <Text size="none" fontSize="14" lineHeight="18">The SSO provider did not respond. This is usually temporary.</Text>
                        </ErrorAlert>
                        <Button caption="Sign in with email instead" fill="outline" color="secondary" onClick={ () => navigate('/auth/sign-in') } />
                    </>
                )}
                {state === 'denied' && (
                    <>
                        <WarningAlert>
                            <Text size="none" fontSize="14" lineHeight="18">Your account is not enabled for Meetings Portal. Ask your manager to request access.</Text>
                        </WarningAlert>
                        <Button caption="Back to sign in" fill="outline" color="secondary" onClick={ () => navigate('/auth/sign-in') } />
                    </>
                )}
            </div>
            <DemoBar options={ SSO_STATES } value={ state } onChange={ setState } />
        </AuthLayout>
    );
}
