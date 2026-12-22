import React from 'react';
import { Avatar, AvatarStack, StatusIndicator, Text } from '@epam/uui';
import { avatarUrl, personById } from '../data';
import type { MeetingStatus, Person, RoomStatus } from '../data';

type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'critical';

const meetingTone: Record<MeetingStatus, Tone> = {
    Scheduled: 'info',
    'In progress': 'success',
    Completed: 'neutral',
    Cancelled: 'critical',
    Draft: 'warning',
};
const roomTone: Record<RoomStatus, Tone> = { Available: 'success', Occupied: 'info', Maintenance: 'critical' };

export function MeetingStatusIndicator({ status }: { status: MeetingStatus }) {
    return <StatusIndicator caption={ status } color={ meetingTone[status] } size="24" fill="outline" />;
}

export function RoomStatusIndicator({ status }: { status: RoomStatus }) {
    return <StatusIndicator caption={ status } color={ roomTone[status] } size="24" fill="outline" />;
}

export function ParticipantStack({ ids, max = 4 }: { ids: number[]; max?: number }) {
    return (
        <AvatarStack
            avatarSize="24"
            direction="right"
            avatarsCount={ max }
            urlArray={ ids.map((id) => avatarUrl(personById(id).name)) }
            rawProps={ { 'aria-label': `${ids.length} participants` } }
        />
    );
}

export function PersonCell({ person, showEmail = true }: { person: Person; showEmail?: boolean }) {
    return (
        <div className="person">
            <Avatar img={ avatarUrl(person.name) } size="36" alt={ person.name } />
            <div className="person__text">
                <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{person.name}</Text>
                {showEmail && <Text size="none" fontSize="12" lineHeight="18" color="secondary">{person.email}</Text>}
            </div>
        </div>
    );
}
