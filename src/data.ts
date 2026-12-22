// Static mock data. The prototype has no backend; every screen reads from here.

export type MeetingStatus = 'Scheduled' | 'In progress' | 'Completed' | 'Cancelled' | 'Draft';
export type MeetingType = 'In person' | 'Online' | 'Hybrid';
export type RoomStatus = 'Available' | 'Occupied' | 'Maintenance';
export type Response = 'Accepted' | 'Pending' | 'Declined';

export interface Person {
    id: number;
    name: string;
    email: string;
    department: string;
    title: string;
    role: 'Organizer' | 'Required' | 'Optional';
    status: 'Active' | 'Invited' | 'Suspended';
}

export interface Room {
    id: number;
    name: string;
    building: string;
    floor: number;
    capacity: number;
    equipment: string[];
    status: RoomStatus;
    utilization: number; // % of working hours booked today
}

export interface Meeting {
    id: number;
    title: string;
    date: string; // display string, e.g. "Tue, 22 Dec"
    start: string;
    end: string;
    roomId: number | null;
    type: MeetingType;
    host: number;
    participantIds: number[];
    status: MeetingStatus;
    agenda?: string;
}

export const people: Person[] = [
    { id: 1, name: 'Anna Kowalski', email: 'anna.kowalski@epam.com', department: 'Delivery', title: 'Engagement Manager', role: 'Organizer', status: 'Active' },
    { id: 2, name: 'Marcus Lee', email: 'marcus.lee@epam.com', department: 'Engineering', title: 'Senior Developer', role: 'Required', status: 'Active' },
    { id: 3, name: 'Priya Natarajan', email: 'priya.natarajan@epam.com', department: 'Design', title: 'UX Lead', role: 'Required', status: 'Active' },
    { id: 4, name: 'Tomasz Nowak', email: 'tomasz.nowak@epam.com', department: 'Engineering', title: 'Tech Lead', role: 'Required', status: 'Active' },
    { id: 5, name: 'Sofia Ricci', email: 'sofia.ricci@epam.com', department: 'QA', title: 'QA Engineer', role: 'Optional', status: 'Active' },
    { id: 6, name: 'Daniel Okafor', email: 'daniel.okafor@epam.com', department: 'Product', title: 'Product Owner', role: 'Required', status: 'Active' },
    { id: 7, name: 'Hana Sato', email: 'hana.sato@epam.com', department: 'Design', title: 'Visual Designer', role: 'Optional', status: 'Invited' },
    { id: 8, name: 'Liam Murphy', email: 'liam.murphy@epam.com', department: 'Engineering', title: 'DevOps Engineer', role: 'Optional', status: 'Active' },
    { id: 9, name: 'Elena Petrova', email: 'elena.petrova@epam.com', department: 'HR', title: 'People Partner', role: 'Required', status: 'Active' },
    { id: 10, name: 'Omar Haddad', email: 'omar.haddad@epam.com', department: 'Finance', title: 'Business Analyst', role: 'Optional', status: 'Suspended' },
    { id: 11, name: 'Grace Chen', email: 'grace.chen@epam.com', department: 'Delivery', title: 'Project Manager', role: 'Required', status: 'Active' },
    { id: 12, name: 'Viktor Horvat', email: 'viktor.horvat@epam.com', department: 'Engineering', title: 'Developer', role: 'Optional', status: 'Invited' },
];

export const rooms: Room[] = [
    { id: 1, name: 'Aurora', building: 'HQ North', floor: 3, capacity: 12, equipment: ['Display', 'Video conferencing', 'Whiteboard'], status: 'Occupied', utilization: 82 },
    { id: 2, name: 'Borealis', building: 'HQ North', floor: 3, capacity: 6, equipment: ['Display', 'Whiteboard'], status: 'Available', utilization: 45 },
    { id: 3, name: 'Cascade', building: 'HQ North', floor: 4, capacity: 20, equipment: ['Projector', 'Video conferencing', 'Microphones'], status: 'Available', utilization: 64 },
    { id: 4, name: 'Delta', building: 'HQ North', floor: 4, capacity: 4, equipment: ['Display'], status: 'Maintenance', utilization: 0 },
    { id: 5, name: 'Everest', building: 'HQ South', floor: 1, capacity: 30, equipment: ['Projector', 'Video conferencing', 'Microphones', 'Whiteboard'], status: 'Occupied', utilization: 91 },
    { id: 6, name: 'Fjord', building: 'HQ South', floor: 2, capacity: 8, equipment: ['Display', 'Video conferencing'], status: 'Available', utilization: 38 },
    { id: 7, name: 'Glacier', building: 'HQ South', floor: 2, capacity: 8, equipment: ['Display', 'Whiteboard'], status: 'Available', utilization: 27 },
    { id: 8, name: 'Horizon', building: 'HQ South', floor: 5, capacity: 16, equipment: ['Projector', 'Video conferencing'], status: 'Available', utilization: 55 },
];

export const meetings: Meeting[] = [
    { id: 101, title: 'Sprint planning', date: 'Tue, 22 Dec', start: '09:30', end: '10:30', roomId: 1, type: 'Hybrid', host: 1, participantIds: [1, 2, 3, 4, 5], status: 'In progress', agenda: 'Review backlog, confirm sprint goal, capacity check.' },
    { id: 102, title: 'Design review: booking flow', date: 'Tue, 22 Dec', start: '11:00', end: '12:00', roomId: 2, type: 'In person', host: 3, participantIds: [3, 6, 7, 1], status: 'Scheduled' },
    { id: 103, title: 'Client sync - Northwind', date: 'Tue, 22 Dec', start: '14:00', end: '15:00', roomId: null, type: 'Online', host: 1, participantIds: [1, 6, 11], status: 'Scheduled' },
    { id: 104, title: 'Quarterly business review', date: 'Wed, 23 Dec', start: '10:00', end: '12:00', roomId: 5, type: 'Hybrid', host: 11, participantIds: [1, 2, 3, 4, 6, 9, 11], status: 'Scheduled' },
    { id: 105, title: 'Onboarding: new joiners', date: 'Wed, 23 Dec', start: '15:00', end: '16:00', roomId: 6, type: 'In person', host: 9, participantIds: [9, 7, 12], status: 'Scheduled' },
    { id: 106, title: 'Architecture deep-dive', date: 'Thu, 24 Dec', start: '13:00', end: '14:30', roomId: 3, type: 'Hybrid', host: 4, participantIds: [4, 2, 8, 1], status: 'Scheduled' },
    { id: 107, title: 'Retrospective', date: 'Mon, 21 Dec', start: '16:00', end: '17:00', roomId: 7, type: 'In person', host: 1, participantIds: [1, 2, 3, 5], status: 'Completed' },
    { id: 108, title: 'Vendor call', date: 'Mon, 21 Dec', start: '11:30', end: '12:00', roomId: null, type: 'Online', host: 11, participantIds: [11, 10], status: 'Cancelled' },
    { id: 109, title: 'Hiring panel - Backend', date: 'Fri, 25 Dec', start: '10:00', end: '11:00', roomId: 2, type: 'In person', host: 4, participantIds: [4, 9], status: 'Draft' },
];

export const equipmentOptions = ['Display', 'Projector', 'Video conferencing', 'Microphones', 'Whiteboard', 'Accessibility loop'];
export const buildingOptions = [{ id: 'HQ North', name: 'HQ North' }, { id: 'HQ South', name: 'HQ South' }, { id: 'Annex', name: 'Annex' }];

export const personById = (id: number) => people.find((p) => p.id === id)!;
export const roomById = (id: number | null) => rooms.find((r) => r.id === id);

// Initials avatar as an inline SVG data URI, so the prototype needs no image assets.
const avatarColors = ['#007BBD', '#528500', '#860F9E', '#C03316', '#9F6B04', '#0954A5', '#0B6F6F', '#AE1955'];
export function avatarUrl(name: string): string {
    const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
    const color = avatarColors[name.length % avatarColors.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="${color}"/><text x="30" y="38" font-family="Arial" font-size="24" font-weight="600" fill="#fff" text-anchor="middle">${initials}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
