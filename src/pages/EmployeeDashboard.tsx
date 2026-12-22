import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, DatePicker, LinkButton, NumericInput, Panel, Text, TimePicker } from '@epam/uui';
import { AppShell } from '../ui/AppShell';
import { PageHeader } from '../ui/PageHeader';
import { DemoBar, useDemoState } from '../ui/DemoBar';
import { EmptyState, ErrorState, SkeletonCard, SkeletonRows } from '../ui/States';
import { Field } from '../ui/FormKit';
import { ParticipantStack } from '../ui/Bits';
import { EMPLOYEE_STATES } from '../screens';
import { meetings, personById, roomById, rooms } from '../data';
import { CalendarIcon, ClockIcon, ErrorIcon, LocationIcon, SearchIcon } from '../icons';

export function EmployeeDashboard() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(EMPLOYEE_STATES);
    const [date, setDate] = useState<string | null>('2026-12-23');
    const [time, setTime] = useState<{ hours: number; minutes: number } | null>({ hours: 10, minutes: 0 });
    const [seats, setSeats] = useState<number | null>(6);

    const today = meetings.filter((m) => m.date === 'Tue, 22 Dec' && m.participantIds.includes(2));
    const mine = meetings.filter((m) => m.participantIds.includes(2));
    const invitations = meetings.filter((m) => m.status === 'Scheduled' && m.participantIds.includes(2) && m.host !== 2).slice(0, 2);
    const free = rooms.filter((r) => r.status === 'Available' && r.capacity >= (seats ?? 1)).slice(0, 3);

    return (
        <AppShell>
            <PageHeader title="My day" subtitle="Tuesday, 22 December" actions={ <Button caption="Find a room" icon={ SearchIcon } color="primary" onClick={ () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }) } /> } />

            {state === 'loading' && (
                <div role="status" aria-busy="true" aria-label="Loading your day">
                    <div className="grid grid--2"><SkeletonCard lines={ 3 } /><SkeletonCard lines={ 3 } /></div>
                    <Panel background="surface-main" shadow cx="mt-18"><SkeletonRows rows={ 4 } cols={ 3 } /></Panel>
                </div>
            )}

            {state === 'error' && (
                <Panel background="surface-main" shadow>
                    <ErrorState icon={ ErrorIcon } title="We couldn't load your meetings" description="Your calendar could not be reached. Check your connection and try again." reference="EMP-504-1C9D" onRetry={ () => setState('default') } />
                </Panel>
            )}

            {state === 'empty' && (
                <div className="grid grid--2">
                    <Panel background="surface-main" shadow cx="card">
                        <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Invitations</Text></div>
                        <EmptyState compact icon={ CalendarIcon } title="You're all caught up" description="New invitations from your colleagues will appear here." />
                    </Panel>
                    <Panel background="surface-main" shadow cx="card">
                        <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Today</Text></div>
                        <EmptyState compact icon={ ClockIcon } title="No meetings today" description="A free day. Use the time to focus, or find a room for a quick catch-up." actionLabel="Find a room" onAction={ () => navigate('/rooms') } />
                    </Panel>
                </div>
            )}

            {state === 'default' && (
                <>
                    <div className="grid grid--2">
                        <Panel background="surface-main" shadow cx="card">
                            <div className="card__head">
                                <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Invitations</Text>
                                <Badge caption={ `${invitations.length} new` } color="info" size="24" />
                            </div>
                            <ul className="rows">
                                {invitations.map((m) => (
                                    <li key={ m.id } className="rows__item rows__item--stack">
                                        <div className="rows__main">
                                            <LinkButton caption={ m.title } onClick={ () => navigate(`/meetings/${m.id}`) } />
                                            <Text size="none" fontSize="12" lineHeight="18" color="secondary">{m.date}, {m.start}-{m.end} - from {personById(m.host).name}</Text>
                                        </div>
                                        <div className="rows__actions">
                                            <Button caption="Accept" size="30" color="primary" />
                                            <Button caption="Maybe" size="30" color="secondary" fill="outline" />
                                            <Button caption="Decline" size="30" color="critical" fill="outline" />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Panel>

                        <Panel background="surface-main" shadow cx="card">
                            <div className="card__head">
                                <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Today</Text>
                                <LinkButton caption="All my meetings" onClick={ () => navigate('/meetings') } />
                            </div>
                            <ul className="rows">
                                {today.map((m) => (
                                    <li key={ m.id } className="rows__item">
                                        <div className="rows__time">
                                            <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{m.start}</Text>
                                            <Text size="none" fontSize="12" lineHeight="18" color="secondary">{m.end}</Text>
                                        </div>
                                        <div className="rows__main">
                                            <LinkButton caption={ m.title } onClick={ () => navigate(`/meetings/${m.id}`) } />
                                            <Text size="none" fontSize="12" lineHeight="18" color="secondary">{roomById(m.roomId)?.name ?? 'Online only'} - {m.type}</Text>
                                        </div>
                                        <ParticipantStack ids={ m.participantIds } max={ 3 } />
                                        {m.status === 'In progress' ? <Button caption="Join" size="30" color="accent" /> : <Button caption="Details" size="30" fill="outline" color="secondary" onClick={ () => navigate(`/meetings/${m.id}`) } />}
                                    </li>
                                ))}
                            </ul>
                        </Panel>
                    </div>

                    <Panel background="surface-main" shadow cx="card mt-18">
                        <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Upcoming this week</Text><Text size="none" fontSize="14" lineHeight="18" color="secondary">{mine.length} meetings</Text></div>
                        <ul className="rows">
                            {mine.filter((m) => m.status === 'Scheduled').slice(0, 4).map((m) => (
                                <li key={ m.id } className="rows__item">
                                    <div className="rows__time rows__time--wide"><Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{m.date}</Text><Text size="none" fontSize="12" lineHeight="18" color="secondary">{m.start}</Text></div>
                                    <div className="rows__main"><LinkButton caption={ m.title } onClick={ () => navigate(`/meetings/${m.id}`) } /></div>
                                    <Text size="none" fontSize="14" lineHeight="18" color="secondary">{roomById(m.roomId)?.name ?? 'Online'}</Text>
                                </li>
                            ))}
                        </ul>
                    </Panel>

                    <Panel background="surface-main" shadow cx="card mt-18">
                        <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Quick room finder</Text></div>
                        <div className="card__body">
                            <div className="finder">
                                <Field label="Date" htmlFor="finder-date"><DatePicker value={ date } onValueChange={ setDate } format="MMM D, YYYY" id="finder-date" /></Field>
                                <Field label="Start time"><TimePicker value={ time } onValueChange={ setTime } format={ 24 } minutesStep={ 15 } /></Field>
                                <Field label="People" htmlFor="finder-seats"><NumericInput id="finder-seats" value={ seats } onValueChange={ setSeats } min={ 1 } max={ 40 } /></Field>
                                <Button caption="Search" icon={ SearchIcon } color="primary" />
                            </div>
                            <div className="grid grid--3">
                                {free.map((r) => (
                                    <Panel key={ r.id } cx="mini" background="surface-main" shadow>
                                        <div className="mini__body">
                                            <Text size="none" fontSize="16" lineHeight="24" fontWeight="600">{r.name}</Text>
                                            <Text size="none" fontSize="12" lineHeight="18" color="secondary"><LocationIcon className="inline-icon" /> {r.building}, floor {r.floor} - seats {r.capacity}</Text>
                                            <Button caption="Request" size="30" fill="outline" color="primary" />
                                        </div>
                                    </Panel>
                                ))}
                            </div>
                        </div>
                    </Panel>
                </>
            )}
            <DemoBar options={ EMPLOYEE_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
