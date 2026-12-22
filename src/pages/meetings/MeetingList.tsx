import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataColumnProps, DataSourceState, useArrayDataSource } from '@epam/uui-core';
import { Button, DataTable, DropdownMenuBody, DropdownMenuButton, DropdownMenuSplitter, IconButton, Panel, Paginator, SearchInput, Tabs, Tag, Text } from '@epam/uui';
import { Dropdown } from '@epam/uui-components';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { EmptyState, ErrorState, SkeletonRows } from '../../ui/States';
import { MeetingStatusIndicator, ParticipantStack } from '../../ui/Bits';
import { MEETING_LIST_STATES } from '../../screens';
import { Meeting, meetings, roomById } from '../../data';
import { AddIcon, CalendarIcon, CopyIcon, DeleteIcon, DownloadIcon, EditIcon, ErrorIcon, FilterIcon, MoreIcon, SearchIcon } from '../../icons';

const tabs = [
    { id: 'upcoming', caption: 'Upcoming', count: 6 },
    { id: 'past', caption: 'Past', count: 1 },
    { id: 'cancelled', caption: 'Cancelled', count: 1 },
    { id: 'drafts', caption: 'Drafts', count: 1 },
];

export function MeetingList() {
    const navigate = useNavigate();
    const [state, setState] = useDemoState(MEETING_LIST_STATES);
    const [tab, setTab] = useState('upcoming');
    const [query, setQuery] = useState<string | undefined>();
    const [tableState, setTableState] = useState<DataSourceState<Record<string, any>, number>>({});

    const items = useMemo(() => {
        const filter: Record<string, (m: Meeting) => boolean> = {
            upcoming: (m) => m.status === 'Scheduled' || m.status === 'In progress',
            past: (m) => m.status === 'Completed',
            cancelled: (m) => m.status === 'Cancelled',
            drafts: (m) => m.status === 'Draft',
        };
        return meetings.filter(filter[tab]);
    }, [tab]);

    const dataSource = useArrayDataSource<Meeting, number, Record<string, any>>({ items, getId: (m) => m.id }, [items]);
    const view = dataSource.useView(tableState, setTableState, {
        getRowOptions: (m) => ({ checkbox: { isVisible: true }, onClick: () => navigate(`/meetings/${m.id}`) }),
        sortBy: (m, sorting) => (sorting.field === 'title' ? m.title : sorting.field === 'when' ? `${m.date}${m.start}` : m.status),
    });

    const columns: DataColumnProps<Meeting>[] = useMemo(() => [
        {
            key: 'title', alignSelf: 'center', caption: 'Meeting', grow: 1, width: 280, isSortable: true, fix: 'left',
            render: (m) => (
                <div className="cell-stack">
                    <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{m.title}</Text>
                    <Text size="none" fontSize="12" lineHeight="18" color="secondary">{m.type}</Text>
                </div>
            ),
        },
        { key: 'when', alignSelf: 'center', caption: 'Date and time', width: 200, isSortable: true, render: (m) => <Text size="none" fontSize="14" lineHeight="18">{m.date}, {m.start}-{m.end}</Text> },
        { key: 'room', alignSelf: 'center', caption: 'Room', width: 120, render: (m) => <Text size="none" fontSize="14" lineHeight="18" color={ m.roomId ? 'primary' : 'tertiary' }>{roomById(m.roomId)?.name ?? 'No room'}</Text> },
        { key: 'people', alignSelf: 'center', caption: 'Participants', width: 150, render: (m) => <ParticipantStack ids={ m.participantIds } /> },
        { key: 'status', alignSelf: 'center', caption: 'Status', width: 140, isSortable: true, render: (m) => <MeetingStatusIndicator status={ m.status } /> },
        {
            key: 'actions', width: 54, fix: 'right', alignSelf: 'center', allowResizing: false,
            render: (m) => (
                <Dropdown
                    placement="bottom-end"
                    renderTarget={ (p) => <IconButton icon={ MoreIcon } color="secondary" rawProps={ { 'aria-label': `Actions for ${m.title}` } } { ...p } /> }
                    renderBody={ (p) => (
                        <DropdownMenuBody { ...p }>
                            <DropdownMenuButton caption="Edit" icon={ EditIcon } onClick={ () => navigate(`/meetings/${m.id}/edit`) } />
                            <DropdownMenuButton caption="Duplicate" icon={ CopyIcon } />
                            <DropdownMenuSplitter />
                            <DropdownMenuButton caption="Cancel meeting" icon={ DeleteIcon } />
                        </DropdownMenuBody>
                    ) }
                />
            ),
        },
    ], [navigate]);

    return (
        <AppShell>
            <PageHeader
                title="Meetings"
                subtitle="Everything you host or are invited to."
                actions={ (
                    <>
                        <Button caption="Export" icon={ DownloadIcon } fill="outline" color="secondary" />
                        <Button caption="New meeting" icon={ AddIcon } color="primary" onClick={ () => navigate('/meetings/new') } />
                    </>
                ) }
            />
            <Panel background="surface-main" shadow cx="card">
                <div className="tabs-bar"><Tabs items={ tabs } value={ tab } onValueChange={ setTab } /></div>
                <div className="toolbar">
                    <div className="toolbar__search"><SearchInput value={ state === 'noresults' ? 'pm stand-up' : query } onValueChange={ setQuery } placeholder="Search by title or participant" debounceDelay={ 300 } /></div>
                    <Button caption="Filters" icon={ FilterIcon } fill="outline" color="secondary" />
                    {state === 'noresults' && <Tag caption="Room: Aurora" color="info" size="30" onClear={ () => {} } />}
                </div>

                {state === 'loading' && <SkeletonRows rows={ 7 } cols={ 5 } />}
                {state === 'error' && <ErrorState icon={ ErrorIcon } title="We couldn't load meetings" description="The list could not be retrieved. Your meetings are unchanged." reference="MTG-500-3B1E" onRetry={ () => setState('default') } />}
                {state === 'empty' && (
                    <EmptyState icon={ CalendarIcon } title="No meetings scheduled" description="Plan your first meeting, pick a room and invite the people you need. You can save it as a draft at any time." actionLabel="Create meeting" onAction={ () => navigate('/meetings/new') } secondaryLabel="Import from calendar" />
                )}
                {state === 'noresults' && (
                    <EmptyState icon={ SearchIcon } title="No meetings match your search" description={ 'Nothing found for "pm stand-up" in Aurora. Check the spelling or remove a filter.' } actionLabel="Clear filters" onAction={ () => setState('default') } />
                )}
                {state === 'default' && (
                    <>
                        <div className="table-wrap" style={ { height: items.length * 48 + 60 } }>
                            <DataTable { ...view.getListProps() } getRows={ view.getVisibleRows } value={ tableState } onValueChange={ setTableState } columns={ columns } headerTextCase="upper" size="48" border={ false } showColumnsConfig={ false } />
                        </div>
                        <div className="table-foot">
                            <Text size="none" fontSize="14" lineHeight="18" color="secondary">Showing {items.length} of {items.length}</Text>
                            <Paginator value={ 1 } onValueChange={ () => {} } totalPages={ 1 } size="30" />
                        </div>
                    </>
                )}
            </Panel>
            <DemoBar options={ MEETING_LIST_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
