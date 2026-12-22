import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Checkbox, ErrorAlert, Panel, StatusIndicator, Text, TextArea } from '@epam/uui';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { Dialog } from '../../ui/Dialog';
import { Field } from '../../ui/FormKit';
import { EmptyState, SkeletonCard, SkeletonRows } from '../../ui/States';
import { MeetingStatusIndicator, PersonCell } from '../../ui/Bits';
import { MEETING_DETAIL_STATES } from '../../screens';
import { meetings, personById, roomById } from '../../data';
import { CalendarIcon, ClockIcon, EditIcon, ErrorIcon, GroupIcon, LocationIcon } from '../../icons';

const responses = ['Accepted', 'Accepted', 'Pending', 'Declined', 'Accepted'] as const;
const responseTone = { Accepted: 'success', Pending: 'warning', Declined: 'critical' } as const;

export function MeetingDetails() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(MEETING_DETAIL_STATES);
    const m = meetings.find((x) => x.id === 102)!;
    const room = roomById(m.roomId);
    const cancelled = state === 'cancelled';

    return (
        <AppShell>
            {state === 'notfound' ? (
                <Panel background="surface-main" shadow>
                    <EmptyState
                        icon={ ErrorIcon }
                        title="Meeting not found"
                        description="This meeting may have been deleted, or you may not have access to it. Check the link or go back to your meetings."
                        actionLabel="Back to meetings"
                        onAction={ () => navigate('/meetings') }
                    />
                </Panel>
            ) : (
                <>
                    <PageHeader
                        title={ state === 'loading' ? 'Loading meeting...' : m.title }
                        subtitle={ state === 'loading' ? undefined : `${m.date}, ${m.start}-${m.end}` }
                        backTo={ { label: 'Meetings', path: '/meetings' } }
                        actions={ state !== 'loading' && (
                            <>
                                <Button caption="Edit" icon={ EditIcon } fill="outline" color="secondary" isDisabled={ cancelled } onClick={ () => navigate(`/meetings/${m.id}/edit`) } />
                                <Button caption="Cancel meeting" color="critical" fill="outline" isDisabled={ cancelled } onClick={ () => setState('cancel') } />
                            </>
                        ) }
                    />
                    {cancelled && (
                        <div className="form-alerts">
                            <ErrorAlert actions={ [{ name: 'UNDO', action: () => setState('default') }] }>
                                <Text size="none" fontSize="14" lineHeight="18">Meeting cancelled. 4 participants were notified and Borealis was released.</Text>
                            </ErrorAlert>
                        </div>
                    )}
                    {state === 'loading' ? (
                        <div className="grid grid--main" role="status" aria-busy="true" aria-label="Loading meeting">
                            <SkeletonCard lines={ 6 } />
                            <Panel background="surface-main" shadow><SkeletonRows rows={ 5 } cols={ 2 } /></Panel>
                        </div>
                    ) : (
                        <div className="grid grid--main">
                            <div className="stack">
                                <Panel background="surface-main" shadow cx="card">
                                    <div className="card__body card__body--lg">
                                        <div className="detail-head">
                                            <MeetingStatusIndicator status={ cancelled ? 'Cancelled' : m.status } />
                                            <Badge caption={ m.type } color="info" fill="outline" size="24" />
                                        </div>
                                        <div className="detail-grid">
                                            <div className="summary"><CalendarIcon /><div><Text size="none" fontSize="12" lineHeight="18" color="secondary">Date</Text><Text size="none" fontSize="14" lineHeight="18">{m.date}</Text></div></div>
                                            <div className="summary"><ClockIcon /><div><Text size="none" fontSize="12" lineHeight="18" color="secondary">Time</Text><Text size="none" fontSize="14" lineHeight="18">{m.start} - {m.end} (1 h)</Text></div></div>
                                            <div className="summary"><LocationIcon /><div><Text size="none" fontSize="12" lineHeight="18" color="secondary">Room</Text><Text size="none" fontSize="14" lineHeight="18">{room ? `${room.name}, ${room.building}, floor ${room.floor}` : 'No room'}</Text></div></div>
                                            <div className="summary"><GroupIcon /><div><Text size="none" fontSize="12" lineHeight="18" color="secondary">Host</Text><Text size="none" fontSize="14" lineHeight="18">{personById(m.host).name}</Text></div></div>
                                        </div>
                                        <div>
                                            <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">Agenda</Text>
                                            <Text size="none" fontSize="14" lineHeight="24" color="secondary">{m.agenda ?? 'Walk through the room-booking flow, collect feedback and agree the next steps.'}</Text>
                                        </div>
                                    </div>
                                </Panel>
                            </div>
                            <Panel background="surface-main" shadow cx="card">
                                <div className="card__head"><Text size="none" fontSize="18" lineHeight="24" fontWeight="600">Participants ({m.participantIds.length})</Text></div>
                                <ul className="rows rows--split">
                                    {m.participantIds.map((pid, i) => {
                                        const r = cancelled ? 'Declined' : responses[i % responses.length];
                                        return (
                                            <li key={ pid } className="rows__item">
                                                <PersonCell person={ personById(pid) } showEmail={ false } />
                                                <StatusIndicator caption={ cancelled ? 'Notified' : r } color={ cancelled ? 'neutral' : responseTone[r] } size="24" fill="outline" />
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Panel>
                        </div>
                    )}
                </>
            )}

            {state === 'cancel' && (
                <Dialog
                    title="Cancel this meeting?"
                    onClose={ () => setState('default') }
                    footer={ (
                        <>
                            <Button caption="Keep meeting" fill="outline" color="secondary" onClick={ () => setState('default') } />
                            <Button caption="Cancel meeting" color="critical" onClick={ () => setState('cancelled') } />
                        </>
                    ) }
                >
                    <div className="stack">
                        <Text size="none" fontSize="14" lineHeight="24">"{m.title}" will be cancelled for all {m.participantIds.length} participants and {room?.name} will be released. This cannot be undone.</Text>
                        <Checkbox label="Notify participants" value onValueChange={ () => {} } />
                        <Field label="Note to participants" optional htmlFor="cancel-note">
                            <TextArea id="cancel-note" value="" onValueChange={ () => {} } placeholder="Explain why the meeting is cancelled" rows={ 3 } />
                        </Field>
                    </div>
                </Dialog>
            )}
            <DemoBar options={ MEETING_DETAIL_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
