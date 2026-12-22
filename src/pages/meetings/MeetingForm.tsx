import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useArrayDataSource } from '@epam/uui-core';
import {
    Button, Checkbox, DatePicker, ErrorAlert, MultiSwitch, Panel, PickerInput, RadioGroup, SuccessAlert, Switch, Text, TextArea, TextInput, TimePicker, WarningAlert,
} from '@epam/uui';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Field, FormActions, SubmitButton } from '../../ui/FormKit';
import { MEETING_FORM_STATES } from '../../screens';
import { Person, Room, people, roomById, rooms } from '../../data';
import { CalendarIcon, ClockIcon, GroupIcon, LocationIcon } from '../../icons';

type Time = { hours: number; minutes: number } | null;
interface Values {
    title: string;
    type: 'In person' | 'Online' | 'Hybrid';
    date: string | null;
    start: Time;
    end: Time;
    roomId: number | null;
    participants: number[];
    agenda: string;
    repeat: string;
    link: string;
    reminder: boolean;
    visibility: string;
}

const blank: Values = { title: '', type: 'In person', date: null, start: null, end: null, roomId: null, participants: [], agenda: '', repeat: 'none', link: '', reminder: true, visibility: 'org' };
const filled: Values = {
    title: 'Design review: booking flow', type: 'Hybrid', date: '2026-12-23', start: { hours: 11, minutes: 0 }, end: { hours: 12, minutes: 0 }, roomId: 2,
    participants: [3, 6, 7, 1], agenda: 'Walk through the room-booking flow, collect feedback and agree the next steps.', repeat: 'none',
    link: 'https://teams.epam.com/l/meetup-join/design-review', reminder: true, visibility: 'org',
};
const presets: Record<string, Values> = {
    empty: blank,
    filled,
    errors: { ...blank, type: 'Hybrid', date: '2026-12-20', start: { hours: 14, minutes: 0 }, end: { hours: 13, minutes: 0 }, link: 'epam.com/join' },
    conflict: { ...filled, date: '2026-12-22', start: { hours: 10, minutes: 0 }, end: { hours: 11, minutes: 0 }, roomId: 1 },
    saving: filled, saved: filled, error: filled,
};

const repeatItems = [{ id: 'none', name: 'Does not repeat' }, { id: 'daily', name: 'Every day' }, { id: 'weekly', name: 'Every week' }, { id: 'monthly', name: 'Every month' }];
const visibilityItems = [
    { id: 'private', name: 'Private - only invited people can see it' },
    { id: 'org', name: 'Organization - anyone at EPAM can find it' },
];
const formatDate = (d: string | null) => (d ? new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : 'Date not set');
const formatTime = (t: Time) => (t ? `${String(t.hours).padStart(2, '0')}:${String(t.minutes).padStart(2, '0')}` : '--:--');

export function MeetingForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [state, setState] = useDemoState(MEETING_FORM_STATES);
    const [v, setV] = useState<Values>(blank);
    const set = <K extends keyof Values>(key: K) => (value: Values[K]) => setV((prev) => ({ ...prev, [key]: value }));

    useEffect(() => { setV(presets[state]); }, [state]);

    const roomDs = useArrayDataSource<Room, number, unknown>({ items: rooms.filter((r) => r.status !== 'Maintenance') }, []);
    const peopleDs = useArrayDataSource<Person, number, unknown>({ items: people.filter((p) => p.status !== 'Suspended') }, []);

    const saving = state === 'saving';
    const showErrors = state === 'errors';
    const conflict = state === 'conflict';
    const room = roomById(v.roomId);
    const tooMany = !!room && v.participants.length > room.capacity;
    const needsRoom = v.type !== 'Online';
    const needsLink = v.type !== 'In person';

    const err = {
        title: showErrors ? 'Enter a meeting title so people know what it is about.' : undefined,
        date: showErrors ? 'Choose a date that is today or later.' : undefined,
        end: showErrors ? 'The end time must be after the start time.' : undefined,
        room: showErrors && needsRoom ? 'Select a room, or switch the meeting to Online.' : conflict ? 'Aurora is booked 09:30-10:30 by "Sprint planning". Pick another room or time.' : undefined,
        people: showErrors ? 'Add at least one participant.' : undefined,
        link: showErrors && needsLink ? 'Enter a valid link that starts with https://.' : undefined,
    };

    return (
        <AppShell>
            <PageHeader
                title={ isEdit ? 'Edit meeting' : 'New meeting' }
                subtitle={ isEdit ? 'Changes are sent to participants when you save.' : 'Invitations are sent when you create the meeting.' }
                backTo={ { label: 'Meetings', path: '/meetings' } }
            />

            <div className="form-alerts">
                {state === 'saved' && (
                    <SuccessAlert actions={ [{ name: 'VIEW MEETING', action: () => navigate('/meetings/102') }] } onClose={ () => setState('filled') }>
                        <Text size="none" fontSize="14" lineHeight="18">Meeting saved. Invitations were sent to {v.participants.length} people.</Text>
                    </SuccessAlert>
                )}
                {state === 'error' && (
                    <ErrorAlert actions={ [{ name: 'TRY AGAIN', action: () => setState('saving') }] } onClose={ () => setState('filled') }>
                        <Text size="none" fontSize="14" lineHeight="18">We could not save your meeting. Your changes are kept on this page.</Text>
                    </ErrorAlert>
                )}
                {conflict && (
                    <WarningAlert actions={ [{ name: 'USE BOREALIS', action: () => setState('filled') }, { name: 'CHANGE TIME', action: () => {} }] }>
                        <Text size="none" fontSize="14" lineHeight="18">Room conflict. Borealis and Fjord are free at this time.</Text>
                    </WarningAlert>
                )}
                {showErrors && (
                    <ErrorAlert>
                        <Text size="none" fontSize="14" lineHeight="18">Fix the {Object.values(err).filter(Boolean).length} highlighted fields to continue.</Text>
                    </ErrorAlert>
                )}
            </div>

            <form className="grid grid--form" onSubmit={ (e) => e.preventDefault() } noValidate>
                <Panel background="surface-main" shadow cx="card">
                    <div className="card__body card__body--lg">
                        <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Details</Text>
                        <Field label="Title" htmlFor="m-title" required error={ err.title }>
                            <TextInput id="m-title" value={ v.title } onValueChange={ (x) => set('title')(x ?? '') } placeholder="e.g. Sprint planning" isInvalid={ !!err.title } isDisabled={ saving } maxLength={ 80 } />
                        </Field>

                        <Field label="Meeting type" required>
                            <MultiSwitch<Values['type']> size="36" value={ v.type } onValueChange={ set('type') } items={ [{ id: 'In person', caption: 'In person', isDisabled: saving }, { id: 'Online', caption: 'Online', isDisabled: saving }, { id: 'Hybrid', caption: 'Hybrid', isDisabled: saving }] } />
                        </Field>

                        <div className="form-grid form-grid--3">
                            <Field label="Date" htmlFor="m-date" required error={ err.date }>
                                <DatePicker id="m-date" value={ v.date } onValueChange={ set('date') } format="MMM D, YYYY" isInvalid={ !!err.date } isDisabled={ saving } placeholder="Select date" />
                            </Field>
                            <Field label="Start" required>
                                <TimePicker value={ v.start } onValueChange={ set('start') } format={ 24 } minutesStep={ 15 } isDisabled={ saving } />
                            </Field>
                            <Field label="End" required error={ err.end }>
                                <TimePicker value={ v.end } onValueChange={ set('end') } format={ 24 } minutesStep={ 15 } isInvalid={ !!err.end } isDisabled={ saving } />
                            </Field>
                        </div>

                        <Field label="Repeat" optional>
                            <RadioGroup items={ repeatItems } value={ v.repeat } onValueChange={ set('repeat') } direction="horizontal" isDisabled={ saving } />
                        </Field>

                        {needsRoom && (
                            <Field label="Room" htmlFor="m-room" required={ v.type === 'In person' } error={ err.room } hint="Rooms under maintenance are hidden.">
                                <PickerInput<Room, number>
                                    dataSource={ roomDs } value={ v.roomId as number } onValueChange={ (x) => set('roomId')(x ?? null) } selectionMode="single" valueType="id"
                                    getName={ (r) => `${r.name} - ${r.building}, seats ${r.capacity}` } entityName="room" placeholder="Select a room" isInvalid={ !!err.room } isDisabled={ saving } rawProps={ { input: { id: 'm-room' } } }
                                />
                            </Field>
                        )}

                        {needsLink && (
                            <Field label="Online meeting link" htmlFor="m-link" required error={ err.link } hint="Paste a Teams, Zoom or Meet link.">
                                <TextInput id="m-link" value={ v.link } onValueChange={ (x) => set('link')(x ?? '') } placeholder="https://" isInvalid={ !!err.link } isDisabled={ saving } />
                            </Field>
                        )}

                        <Field label="Participants" htmlFor="m-people" required error={ err.people } info="People receive an invitation by email and in their dashboard.">
                            <PickerInput<Person, number>
                                dataSource={ peopleDs } value={ v.participants } onValueChange={ (x) => set('participants')(x ?? []) } selectionMode="multi" valueType="id"
                                getName={ (p) => p.name } entityName="participant" placeholder="Add people" isInvalid={ !!err.people } isDisabled={ saving } maxItems={ 4 } rawProps={ { input: { id: 'm-people' } } }
                            />
                        </Field>

                        <Field label="Agenda" htmlFor="m-agenda" optional>
                            <TextArea id="m-agenda" value={ v.agenda } onValueChange={ (x) => set('agenda')(x ?? '') } placeholder="What should people prepare? What will you decide?" rows={ 4 } isDisabled={ saving } maxLength={ 500 } />
                        </Field>

                        <div className="form-grid">
                            <Field label="Visibility"><RadioGroup items={ visibilityItems } value={ v.visibility } onValueChange={ set('visibility') } direction="vertical" isDisabled={ saving } /></Field>
                            <Field label="Notifications">
                                <div className="stack stack--sm">
                                    <Switch label="Remind everyone 15 minutes before" value={ v.reminder } onValueChange={ set('reminder') } isDisabled={ saving } />
                                    <Checkbox label="Allow participants to forward the invitation" value={ false } onValueChange={ () => {} } isDisabled={ saving } />
                                </div>
                            </Field>
                        </div>
                    </div>
                </Panel>

                <aside className="stack">
                    <Panel background="surface-main" shadow cx="card">
                        <div className="card__body">
                            <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Summary</Text>
                            <div className="summary"><CalendarIcon /><Text size="none" fontSize="14" lineHeight="18">{formatDate(v.date)}</Text></div>
                            <div className="summary"><ClockIcon /><Text size="none" fontSize="14" lineHeight="18">{formatTime(v.start)} - {formatTime(v.end)}</Text></div>
                            <div className="summary"><LocationIcon /><Text size="none" fontSize="14" lineHeight="18">{room ? `${room.name}, ${room.building}` : v.type === 'Online' ? 'Online only' : 'No room selected'}</Text></div>
                            <div className="summary"><GroupIcon /><Text size="none" fontSize="14" lineHeight="18">{v.participants.length} participants</Text></div>
                            {tooMany && <WarningAlert size="36"><Text size="none" fontSize="12" lineHeight="18">{room!.name} seats {room!.capacity}.</Text></WarningAlert>}
                        </div>
                    </Panel>
                </aside>

                <div className="grid__full">
                    <FormActions align="end">
                        <Button caption="Cancel" fill="outline" color="secondary" isDisabled={ saving } onClick={ () => navigate('/meetings') } />
                        <Button caption="Save as draft" fill="outline" color="primary" isDisabled={ saving } />
                        <SubmitButton pending={ saving } caption={ isEdit ? 'Save changes' : 'Create meeting' } pendingCaption="Saving..." onClick={ () => setState('saving') } />
                    </FormActions>
                </div>
            </form>
            <DemoBar options={ MEETING_FORM_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
