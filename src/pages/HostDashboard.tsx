import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, LinkButton, Panel, ProgressBar, Text, WarningAlert } from '@epam/uui';
import { AppShell } from '../ui/AppShell';
import { PageHeader } from '../ui/PageHeader';
import { DemoBar, useDemoState } from '../ui/DemoBar';
import { EmptyState, ErrorState, SkeletonCard, SkeletonRows } from '../ui/States';
import { MeetingStatusIndicator, ParticipantStack } from '../ui/Bits';
import { HOST_STATES } from '../screens';
import { meetings, roomById, rooms } from '../data';
import { AddIcon, CalendarIcon, LocationIcon, ErrorIcon } from '../icons';

const kpis = [
    { label: 'Meetings today', value: '3', note: '1 in progress', tone: 'info' as const },
    { label: 'Rooms in use now', value: '2 / 8', note: '1 under maintenance', tone: 'warning' as const },
    { label: 'Unanswered invitations', value: '5', note: '2 older than 48 hours', tone: 'warning' as const },
    { label: 'Attendance rate (30 days)', value: '92%', note: '+3 pts vs previous', tone: 'success' as const },
];

export function HostDashboard() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(HOST_STATES);
    const today = meetings.filter((m) => m.date === 'Tue, 22 Dec');

    return (
        <AppShell>
            <PageHeader
                title="Good morning, Anna"
                subtitle="Tuesday, 22 December"
                actions={ (
                    <>
                        <Button caption="Book a room" fill="outline" color="secondary" icon={ LocationIcon } onClick={ () => navigate('/rooms') } />
                        <Button caption="New meeting" color="primary" icon={ AddIcon } onClick={ () => navigate('/meetings/new') } />
                    </>
                ) }
            />

            {state === 'loading' && (
                <div role="status" aria-busy="true" aria-label="Loading dashboard">
                    <div className="grid grid--4"><SkeletonCard lines={ 1 } /><SkeletonCard lines={ 1 } /><SkeletonCard lines={ 1 } /><SkeletonCard lines={ 1 } /></div>
                    <div className="grid grid--main mt-18">
                        <Panel background="surface-main" shadow><SkeletonRows rows={ 5 } cols={ 4 } /></Panel>
                        <SkeletonCard lines={ 6 } />
                    </div>
                </div>
            )}

            {state === 'error' && (
                <Panel background="surface-main" shadow>
                    <ErrorState icon={ ErrorIcon } title="We couldn't load your dashboard" description="The meetings service is not responding. Your data is safe; try again in a moment." reference="HST-503-7F2A" onRetry={ () => setState('default') } />
                </Panel>
            )}

            {state === 'empty' && (
                <Panel background="surface-main" shadow>
                    <EmptyState
                        icon={ CalendarIcon }
                        title="No meetings yet"
                        description="Create your first meeting to invite colleagues and reserve a room. Everything you host will show up here."
                        actionLabel="Create meeting"
                        onAction={ () => navigate('/meetings/new') }
                        secondaryLabel="Browse rooms"
                        onSecondary={ () => navigate('/rooms') }
                    />
                </Panel>
            )}

            {state === 'default' && (
                <>
                    <div className="grid grid--4">
                        {kpis.map((k) => (
                            <Panel key={ k.label } background="surface-main" shadow cx="card">
                                <div className="card__body">
                                    <Text size="none" fontSize="14" lineHeight="18" color="secondary">{k.label}</Text>
                                    <Text size="none" fontSize="30" lineHeight="36" fontWeight="600">{k.value}</Text>
                                    <Text size="none" fontSize="12" lineHeight="18" color={ k.tone === 'success' ? 'success' : k.tone === 'warning' ? 'warning' : 'info' }>{k.note}</Text>
                                </div>
                            </Panel>
                        ))}
                    </div>

                    <div className="grid grid--main mt-18">
                        <Panel background="surface-main" shadow cx="card">
                            <div className="card__head">
                                <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Today's meetings</Text>
                                <LinkButton caption="View all" onClick={ () => navigate('/meetings') } />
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
                                            <Text size="none" fontSize="12" lineHeight="18" color="secondary">{roomById(m.roomId)?.name ?? 'No room'} - {m.type}</Text>
                                        </div>
                                        <ParticipantStack ids={ m.participantIds } />
                                        <MeetingStatusIndicator status={ m.status } />
                                    </li>
                                ))}
                            </ul>
                        </Panel>

                        <div className="stack">
                            <Panel background="surface-main" shadow cx="card">
                                <div className="card__head">
                                    <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Room utilization</Text>
                                    <LinkButton caption="Rooms" onClick={ () => navigate('/rooms') } />
                                </div>
                                <div className="card__body">
                                    {rooms.slice(0, 5).map((r) => (
                                        <div key={ r.id } className="util">
                                            <div className="util__label">
                                                <Text size="none" fontSize="14" lineHeight="18">{r.name}</Text>
                                                <Text size="none" fontSize="12" lineHeight="18" color="secondary">{r.utilization}%</Text>
                                            </div>
                                            <ProgressBar progress={ r.utilization } hideLabel size="12" />
                                        </div>
                                    ))}
                                </div>
                            </Panel>
                            <Panel background="surface-main" shadow cx="card">
                                <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Needs attention</Text></div>
                                <div className="card__body">
                                    <WarningAlert size="36" actions={ [{ name: 'VIEW', action: () => navigate('/rooms/4/edit') }] }>
                                        <Text size="none" fontSize="14" lineHeight="18">Delta is under maintenance until Friday.</Text>
                                    </WarningAlert>
                                    <WarningAlert size="36" actions={ [{ name: 'REMIND', action: () => {} }] }>
                                        <Text size="none" fontSize="14" lineHeight="18">3 people have not answered "Quarterly business review".</Text>
                                    </WarningAlert>
                                </div>
                            </Panel>
                        </div>
                    </div>
                </>
            )}
            <DemoBar options={ HOST_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
