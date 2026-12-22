import React, { useEffect, useState } from 'react';
import { Button, ErrorAlert, MultiSwitch, SuccessAlert, Tag, Text, TextArea, WarningAlert } from '@epam/uui';
import { Dialog } from '../../ui/Dialog';
import { Field, SubmitButton } from '../../ui/FormKit';

export type InviteState = 'invite' | 'invite-errors' | 'invite-sending' | 'invite-partial' | 'invite-done';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const seed: Record<InviteState, string> = {
    invite: 'priya.n@epam.com, tomasz.n@epam.com',
    'invite-errors': 'priya.n@epam.com, tomasz.n@, @epam.com',
    'invite-sending': 'priya.n@epam.com, tomasz.n@epam.com, grace.c@epam.com',
    'invite-partial': 'priya.n@epam.com, tomasz.n@epam.com, grace.c@epam.com',
    'invite-done': 'priya.n@epam.com, tomasz.n@epam.com, grace.c@epam.com',
};
const failures: Record<string, string> = { 'grace.c@epam.com': 'Already a participant' };

const parse = (raw: string) => raw.split(/[,\s;]+/).map((s) => s.trim()).filter(Boolean);

export function InviteDialog({ state, onClose, onState }: { state: InviteState; onClose: () => void; onState: (s: string) => void }) {
    const [raw, setRaw] = useState(seed[state]);
    const [role, setRole] = useState('Required');
    useEffect(() => { setRaw(seed[state]); }, [state]);

    const emails = parse(raw);
    const invalid = emails.filter((e) => !EMAIL.test(e));
    const valid = emails.filter((e) => EMAIL.test(e));
    const sending = state === 'invite-sending';
    const result = state === 'invite-partial' || state === 'invite-done';
    const failed = state === 'invite-partial' ? valid.filter((e) => failures[e]) : [];
    const hasError = invalid.length > 0;

    const footer = result ? (
        <>
            {state === 'invite-partial' && <Button caption="Retry failed" fill="outline" color="primary" onClick={ () => onState('invite-sending') } />}
            <Button caption="Done" color="primary" onClick={ onClose } />
        </>
    ) : (
        <>
            <Button caption="Cancel" fill="outline" color="secondary" isDisabled={ sending } onClick={ onClose } />
            <SubmitButton pending={ sending } caption={ `Send ${valid.length || ''} invitation${valid.length === 1 ? '' : 's'}`.replace('  ', ' ') } pendingCaption="Sending..." isDisabled={ hasError || valid.length === 0 } onClick={ () => onState('invite-sending') } />
        </>
    );

    return (
        <Dialog title="Invite participants" onClose={ onClose } footer={ footer } width={ 520 }>
            <div className="stack">
                {state === 'invite-partial' && (
                    <WarningAlert size="36"><Text size="none" fontSize="14" lineHeight="18">{valid.length - failed.length} of {valid.length} invitations sent. {failed.length} failed.</Text></WarningAlert>
                )}
                {state === 'invite-done' && <SuccessAlert size="36"><Text size="none" fontSize="14" lineHeight="18">{valid.length} invitations sent.</Text></SuccessAlert>}
                {hasError && !result && <ErrorAlert size="36"><Text size="none" fontSize="14" lineHeight="18">{invalid.length} {invalid.length === 1 ? 'address is' : 'addresses are'} not valid. Fix or remove them to continue.</Text></ErrorAlert>}

                {!result && (
                    <>
                        <Field label="Email addresses" htmlFor="invite-emails" required hint="Separate addresses with commas, spaces or new lines." error={ hasError ? `Check: ${invalid.join(', ')}` : undefined }>
                            <TextArea id="invite-emails" value={ raw } onValueChange={ (x) => setRaw(x ?? '') } rows={ 3 } placeholder="name@epam.com, name2@epam.com" isInvalid={ hasError } isDisabled={ sending } />
                        </Field>
                        <div className="tags" aria-label="Parsed addresses">
                            {emails.map((e) => <Tag key={ e } caption={ e } size="24" color={ EMAIL.test(e) ? 'neutral' : 'critical' } fill={ EMAIL.test(e) ? 'solid' : 'outline' } />)}
                        </div>
                        <Field label="Role">
                            <MultiSwitch<string> size="30" value={ role } onValueChange={ setRole } items={ ['Required', 'Optional'].map((r) => ({ id: r, caption: r, isDisabled: sending })) } />
                        </Field>
                    </>
                )}

                {result && (
                    <ul className="rows">
                        {valid.map((e) => (
                            <li key={ e } className="rows__item">
                                <div className="rows__main"><Text size="none" fontSize="14" lineHeight="18">{e}</Text>{failures[e] && state === 'invite-partial' && <Text size="none" fontSize="12" lineHeight="18" color="critical">{failures[e]}</Text>}</div>
                                <Tag caption={ failures[e] && state === 'invite-partial' ? 'Failed' : 'Sent' } size="24" color={ failures[e] && state === 'invite-partial' ? 'critical' : 'success' } />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Dialog>
    );
}
