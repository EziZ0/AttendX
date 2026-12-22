import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useArrayDataSource } from '@epam/uui-core';
import { Button, CheckboxGroup, ErrorAlert, LinkButton, NumericInput, Panel, PickerInput, SuccessAlert, Switch, Text, TextArea, TextInput, WarningAlert } from '@epam/uui';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Dialog } from '../../ui/Dialog';
import { Field, FormActions, SubmitButton } from '../../ui/FormKit';
import { ROOM_FORM_STATES } from '../../screens';
import { buildingOptions, equipmentOptions, meetings, roomById } from '../../data';

interface Values {
    name: string;
    building: string | null;
    floor: number | null;
    capacity: number | null;
    equipment: string[];
    description: string;
    bookable: boolean;
    approval: boolean;
}

const blank: Values = { name: '', building: null, floor: null, capacity: null, equipment: [], description: '', bookable: true, approval: false };
const filled: Values = { name: 'Cascade', building: 'HQ North', floor: 4, capacity: 20, equipment: ['Projector', 'Video conferencing', 'Microphones'], description: 'Large room for workshops and client sessions. Step-free access.', bookable: true, approval: false };
const presets: Record<string, Values> = {
    empty: blank,
    filled,
    errors: { ...blank, capacity: 0, floor: null },
    duplicate: { ...filled, name: 'Aurora' },
    saving: filled, saved: filled, error: filled, delete: filled, blocked: filled,
};
const equipmentItems = equipmentOptions.map((e) => ({ id: e, name: e }));

export function RoomForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const room = roomById(Number(id));
    const [state, setState] = useDemoState(ROOM_FORM_STATES);
    const [v, setV] = useState<Values>(blank);
    const set = <K extends keyof Values>(key: K) => (value: Values[K]) => setV((p) => ({ ...p, [key]: value }));
    useEffect(() => { setV(presets[state]); }, [state]);

    const buildingDs = useArrayDataSource<{ id: string; name: string }, string, unknown>({ items: buildingOptions }, []);
    const saving = state === 'saving';
    const showErrors = state === 'errors';
    const err = {
        name: showErrors ? 'Enter a room name.' : state === 'duplicate' ? 'A room named "Aurora" already exists in HQ North. Use a different name.' : undefined,
        building: showErrors ? 'Select the building this room is in.' : undefined,
        capacity: showErrors ? 'Capacity must be a whole number between 1 and 200.' : undefined,
    };
    const upcoming = meetings.filter((m) => m.roomId === 3 && m.status === 'Scheduled');

    return (
        <AppShell>
            <PageHeader
                title={ isEdit ? `Edit ${room?.name ?? 'room'}` : 'Add room' }
                subtitle="Rooms appear in the meeting form once they are saved and bookable."
                backTo={ { label: 'Rooms', path: '/rooms' } }
            />
            <div className="form-alerts">
                {state === 'saved' && <SuccessAlert actions={ [{ name: 'BACK TO ROOMS', action: () => navigate('/rooms') }] } onClose={ () => setState('filled') }><Text size="none" fontSize="14" lineHeight="18">Room saved. It is now available for booking.</Text></SuccessAlert>}
                {state === 'error' && <ErrorAlert actions={ [{ name: 'TRY AGAIN', action: () => setState('saving') }] } onClose={ () => setState('filled') }><Text size="none" fontSize="14" lineHeight="18">We could not save this room. Your changes are kept on this page.</Text></ErrorAlert>}
                {showErrors && <ErrorAlert><Text size="none" fontSize="14" lineHeight="18">Fix the {Object.values(err).filter(Boolean).length} highlighted fields to continue.</Text></ErrorAlert>}
                {state === 'duplicate' && <WarningAlert><Text size="none" fontSize="14" lineHeight="18">Room names must be unique within a building.</Text></WarningAlert>}
            </div>

            <form onSubmit={ (e) => e.preventDefault() } noValidate>
                <Panel background="surface-main" shadow cx="card card--narrow">
                    <div className="card__body card__body--lg">
                        <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Room details</Text>
                        <Field label="Room name" htmlFor="r-name" required error={ err.name }>
                            <TextInput id="r-name" value={ v.name } onValueChange={ (x) => set('name')(x ?? '') } placeholder="e.g. Aurora" isInvalid={ !!err.name } isDisabled={ saving } />
                        </Field>
                        <div className="form-grid form-grid--3">
                            <Field label="Building" htmlFor="r-building" required error={ err.building }>
                                <PickerInput<{ id: string; name: string }, string> dataSource={ buildingDs } value={ v.building as string } onValueChange={ (x) => set('building')(x ?? null) } selectionMode="single" valueType="id" getName={ (b) => b.name } entityName="building" placeholder="Select building" isInvalid={ !!err.building } isDisabled={ saving } rawProps={ { input: { id: 'r-building' } } } />
                            </Field>
                            <Field label="Floor" htmlFor="r-floor" optional>
                                <NumericInput id="r-floor" value={ v.floor } onValueChange={ set('floor') } min={ -2 } max={ 40 } placeholder="0" isDisabled={ saving } />
                            </Field>
                            <Field label="Capacity" htmlFor="r-capacity" required error={ err.capacity } hint="Number of seats">
                                <NumericInput id="r-capacity" value={ v.capacity } onValueChange={ set('capacity') } min={ 0 } max={ 200 } placeholder="e.g. 12" isInvalid={ !!err.capacity } isDisabled={ saving } />
                            </Field>
                        </div>
                        <Field label="Equipment" optional>
                            <CheckboxGroup items={ equipmentItems } value={ v.equipment } onValueChange={ set('equipment') } direction="horizontal" isDisabled={ saving } />
                        </Field>
                        <Field label="Description" htmlFor="r-desc" optional>
                            <TextArea id="r-desc" value={ v.description } onValueChange={ (x) => set('description')(x ?? '') } rows={ 3 } maxLength={ 300 } placeholder="Access notes, layout, rules" isDisabled={ saving } />
                        </Field>
                        <div className="stack stack--sm">
                            <Switch label="Room can be booked" value={ v.bookable } onValueChange={ set('bookable') } isDisabled={ saving } />
                            <Switch label="Bookings need approval" value={ v.approval } onValueChange={ set('approval') } isDisabled={ saving } />
                        </div>
                    </div>
                </Panel>
                <FormActions align={ isEdit ? 'between' : 'end' }>
                    {isEdit && <LinkButton caption="Delete room" color="critical" isDisabled={ saving } onClick={ () => setState('delete') } />}
                    <div className="form-actions__group">
                        <Button caption="Cancel" fill="outline" color="secondary" isDisabled={ saving } onClick={ () => navigate('/rooms') } />
                        <SubmitButton pending={ saving } caption={ isEdit ? 'Save changes' : 'Add room' } pendingCaption="Saving..." onClick={ () => setState('saving') } />
                    </div>
                </FormActions>
            </form>

            {state === 'delete' && (
                <Dialog title="Delete Cascade?" onClose={ () => setState('filled') } footer={ <><Button caption="Keep room" fill="outline" color="secondary" onClick={ () => setState('filled') } /><Button caption="Delete room" color="critical" onClick={ () => setState('blocked') } /></> }>
                    <Text size="none" fontSize="14" lineHeight="24">This permanently removes the room and its booking history. Past meetings keep the room name for reference.</Text>
                </Dialog>
            )}
            {state === 'blocked' && (
                <Dialog title="Cascade can't be deleted yet" onClose={ () => setState('filled') } footer={ <><Button caption="Close" fill="outline" color="secondary" onClick={ () => setState('filled') } /><Button caption="Deactivate room instead" color="primary" onClick={ () => setState('saved') } /></> }>
                    <div className="stack">
                        <WarningAlert size="36"><Text size="none" fontSize="14" lineHeight="18">{upcoming.length} upcoming meeting is booked in this room.</Text></WarningAlert>
                        <ul className="rows">
                            {upcoming.map((m) => <li key={ m.id } className="rows__item"><div className="rows__main"><Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{m.title}</Text><Text size="none" fontSize="12" lineHeight="18" color="secondary">{m.date}, {m.start}-{m.end}</Text></div></li>)}
                        </ul>
                        <Text size="none" fontSize="14" lineHeight="24" color="secondary">Move or cancel these meetings first, or deactivate the room so nobody can book it.</Text>
                    </div>
                </Dialog>
            )}
            <DemoBar options={ ROOM_FORM_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
