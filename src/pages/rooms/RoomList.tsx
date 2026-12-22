import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Panel, ProgressBar, SearchInput, Tabs, Tag, Text } from '@epam/uui';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { EmptyState, ErrorState, SkeletonCard, SkeletonRows } from '../../ui/States';
import { RoomStatusIndicator } from '../../ui/Bits';
import { ROOM_LIST_STATES } from '../../screens';
import { meetings, rooms } from '../../data';
import { AddIcon, EditIcon, ErrorIcon, GroupIcon, LocationIcon, SearchIcon } from '../../icons';

const HOURS = Array.from({ length: 11 }, (_, i) => 8 + i); // 08:00 - 18:00
const toHours = (t: string) => { const [h, m] = t.split(':').map(Number); return h + m / 60; };

// Today's bookings per room, derived from the meeting mock plus a few extra blocks for a realistic day.
const extra: Record<number, { start: string; end: string; title: string }[]> = {
    3: [{ start: '09:00', end: '11:00', title: 'Training' }, { start: '15:00', end: '17:00', title: 'Workshop' }],
    5: [{ start: '08:30', end: '12:00', title: 'Town hall prep' }, { start: '13:00', end: '17:30', title: 'Client visit' }],
    6: [{ start: '14:00', end: '15:30', title: '1:1s' }],
    8: [{ start: '10:00', end: '12:30', title: 'Planning' }],
};
const bookingsFor = (roomId: number) => [
    ...meetings.filter((m) => m.roomId === roomId && m.date === 'Tue, 22 Dec').map((m) => ({ start: m.start, end: m.end, title: m.title })),
    ...(extra[roomId] ?? []),
];

function Availability() {
    return (
        <div className="timeline" role="table" aria-label="Room availability for Tuesday, 22 December">
            <div className="timeline__row timeline__row--head" role="row">
                <div className="timeline__name" role="columnheader"><Text size="none" fontSize="12" lineHeight="18" color="secondary">Room</Text></div>
                <div className="timeline__track timeline__track--head">
                    {HOURS.map((h) => <span key={ h } className="timeline__hour" style={ { left: `${((h - 8) / 10) * 100}%` } }>{String(h).padStart(2, '0')}:00</span>)}
                </div>
            </div>
            {rooms.map((r) => (
                <div className="timeline__row" role="row" key={ r.id }>
                    <div className="timeline__name" role="rowheader">
                        <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{r.name}</Text>
                        <Text size="none" fontSize="12" lineHeight="18" color="secondary">{r.building} - {r.capacity} seats</Text>
                    </div>
                    <div className={ `timeline__track${r.status === 'Maintenance' ? ' timeline__track--off' : ''}` } role="cell">
                        {HOURS.slice(1).map((h) => <span key={ h } className="timeline__line" style={ { left: `${((h - 8) / 10) * 100}%` } } />)}
                        {r.status === 'Maintenance'
                            ? <span className="timeline__off">Under maintenance until Friday</span>
                            : bookingsFor(r.id).map((b, i) => (
                                <span key={ i } className="timeline__block" title={ `${b.title} ${b.start}-${b.end}` } style={ { left: `${((toHours(b.start) - 8) / 10) * 100}%`, width: `${((toHours(b.end) - toHours(b.start)) / 10) * 100}%` } }>{b.title}</span>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export function RoomList() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(ROOM_LIST_STATES);
    const [params] = useSearchParams();
    const [tab, setTab] = useState(params.get('tab') === 'availability' ? 'availability' : 'rooms');
    const [query, setQuery] = useState<string | undefined>();

    return (
        <AppShell>
            <PageHeader title="Meeting rooms" subtitle="Manage rooms and check availability across buildings." actions={ <Button caption="Add room" icon={ AddIcon } color="primary" onClick={ () => navigate('/rooms/new') } /> } />
            <Panel background="surface-main" shadow cx="card">
                <div className="tabs-bar"><Tabs items={ [{ id: 'rooms', caption: 'Rooms', count: rooms.length }, { id: 'availability', caption: 'Availability today' }] } value={ tab } onValueChange={ setTab } /></div>
                <div className="toolbar">
                    <div className="toolbar__search"><SearchInput value={ state === 'noresults' ? 'projector 40' : query } onValueChange={ setQuery } placeholder="Search rooms" debounceDelay={ 300 } /></div>
                    {state === 'noresults' && <><Tag caption="Capacity 40+" color="info" size="30" onClear={ () => {} } /><Tag caption="Projector" color="info" size="30" onClear={ () => {} } /></>}
                </div>

                {state === 'loading' && (tab === 'rooms'
                    ? <div className="card__body"><div className="grid grid--3"><SkeletonCard lines={ 4 } /><SkeletonCard lines={ 4 } /><SkeletonCard lines={ 4 } /></div></div>
                    : <SkeletonRows rows={ 8 } cols={ 3 } />)}
                {state === 'error' && <ErrorState icon={ ErrorIcon } title="We couldn't load rooms" description="Room data is temporarily unavailable. Bookings are not affected." reference="ROOM-500-9D4C" onRetry={ () => setState('default') } />}
                {state === 'empty' && <EmptyState icon={ LocationIcon } title="No meeting rooms yet" description="Add your first room so hosts can reserve it. You can set capacity, equipment and booking rules." actionLabel="Add room" onAction={ () => navigate('/rooms/new') } secondaryLabel="Import from CSV" />}
                {state === 'noresults' && <EmptyState icon={ SearchIcon } title="No rooms match these filters" description="No room seats 40 or more with a projector. Try a smaller capacity or remove a filter." actionLabel="Clear filters" onAction={ () => setState('default') } />}

                {state === 'default' && tab === 'availability' && <Availability />}
                {state === 'default' && tab === 'rooms' && (
                    <div className="card__body">
                        <div className="grid grid--3">
                            {rooms.map((r) => (
                                <Panel key={ r.id } background="surface-main" shadow cx="room">
                                    <div className="room__body">
                                        <div className="room__head">
                                            <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">{r.name}</Text>
                                            <RoomStatusIndicator status={ r.status } />
                                        </div>
                                        <div className="summary"><LocationIcon /><Text size="none" fontSize="14" lineHeight="18" color="secondary">{r.building}, floor {r.floor}</Text></div>
                                        <div className="summary"><GroupIcon /><Text size="none" fontSize="14" lineHeight="18" color="secondary">Seats {r.capacity}</Text></div>
                                        <div className="tags">{r.equipment.map((e) => <Tag key={ e } caption={ e } size="24" />)}</div>
                                        <div className="util">
                                            <div className="util__label"><Text size="none" fontSize="12" lineHeight="18" color="secondary">Booked today</Text><Text size="none" fontSize="12" lineHeight="18">{r.utilization}%</Text></div>
                                            <ProgressBar progress={ r.utilization } hideLabel size="12" />
                                        </div>
                                        <div className="room__actions">
                                            <Button caption="Edit" icon={ EditIcon } size="30" fill="outline" color="secondary" onClick={ () => navigate(`/rooms/${r.id}/edit`) } />
                                            <Button caption="Book" size="30" color="primary" isDisabled={ r.status === 'Maintenance' } onClick={ () => navigate('/meetings/new') } />
                                        </div>
                                    </div>
                                </Panel>
                            ))}
                        </div>
                    </div>
                )}
            </Panel>
            <DemoBar options={ ROOM_LIST_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
