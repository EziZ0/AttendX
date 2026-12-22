import React, { useEffect, useMemo, useState } from 'react';
import { DataColumnProps, DataSourceState, useArrayDataSource } from '@epam/uui-core';
import { Badge, Button, DataTable, DropdownMenuBody, DropdownMenuButton, DropdownMenuSplitter, IconButton, Panel, Paginator, SearchInput, StatusIndicator, Tag, Text } from '@epam/uui';
import { Dropdown } from '@epam/uui-components';
import { AppShell } from '../../ui/AppShell';
import { PageHeader } from '../../ui/PageHeader';
import { DemoBar, useDemoState } from '../../ui/DemoBar';
import { EmptyState, ErrorState, SkeletonRows } from '../../ui/States';
import { PersonCell } from '../../ui/Bits';
import { InviteDialog, InviteState } from './InviteDialog';
import { PARTICIPANT_STATES } from '../../screens';
import { Person, people } from '../../data';
import { DeleteIcon, DownloadIcon, ErrorIcon, FilterIcon, GroupIcon, MailIcon, MoreIcon, SearchIcon, SendIcon } from '../../icons';

const statusTone = { Active: 'success', Invited: 'info', Suspended: 'critical' } as const;

export function ParticipantList() {
    const [state, setState] = useDemoState(PARTICIPANT_STATES);
    const [query, setQuery] = useState<string | undefined>();
    const [tableState, setTableState] = useState<DataSourceState<Record<string, any>, number>>({});

    // The "Rows selected" state pre-checks three rows so the bulk-action bar is visible.
    useEffect(() => { setTableState((s) => ({ ...s, checked: state === 'selected' ? [2, 3, 5] : [] })); }, [state]);

    const dataSource = useArrayDataSource<Person, number, Record<string, any>>({ items: people, getId: (p) => p.id }, []);
    const view = dataSource.useView(tableState, setTableState, {
        getRowOptions: () => ({ checkbox: { isVisible: true } }),
        sortBy: (p, sorting) => (sorting.field === 'name' ? p.name : sorting.field === 'department' ? p.department : p.status),
    });

    const columns: DataColumnProps<Person>[] = useMemo(() => [
        { key: 'name', alignSelf: 'center', caption: 'Name', grow: 1, width: 280, isSortable: true, fix: 'left', render: (p) => <PersonCell person={ p } /> },
        { key: 'department', alignSelf: 'center', caption: 'Department', width: 150, isSortable: true, render: (p) => <Text size="none" fontSize="14" lineHeight="18">{p.department}</Text> },
        { key: 'title', alignSelf: 'center', caption: 'Job title', width: 180, render: (p) => <Text size="none" fontSize="14" lineHeight="18" color="secondary">{p.title}</Text> },
        { key: 'role', alignSelf: 'center', caption: 'Meeting role', width: 130, render: (p) => <Badge caption={ p.role } size="24" color={ p.role === 'Organizer' ? 'info' : 'neutral' } fill="outline" /> },
        { key: 'status', alignSelf: 'center', caption: 'Status', width: 130, isSortable: true, render: (p) => <StatusIndicator caption={ p.status } color={ statusTone[p.status] } size="24" fill="outline" /> },
        {
            key: 'actions', width: 54, fix: 'right', alignSelf: 'center', allowResizing: false,
            render: (p) => (
                <Dropdown
                    placement="bottom-end"
                    renderTarget={ (t) => <IconButton icon={ MoreIcon } color="secondary" rawProps={ { 'aria-label': `Actions for ${p.name}` } } { ...t } /> }
                    renderBody={ (b) => (
                        <DropdownMenuBody { ...b }>
                            <DropdownMenuButton caption="Change role" />
                            <DropdownMenuButton caption="Resend invitation" icon={ SendIcon } isDisabled={ p.status === 'Active' } />
                            <DropdownMenuSplitter />
                            <DropdownMenuButton caption="Remove" icon={ DeleteIcon } />
                        </DropdownMenuBody>
                    ) }
                />
            ),
        },
    ], []);

    const checkedCount = tableState.checked?.length ?? 0;
    const inviteOpen = state.startsWith('invite');
    const tableVisible = state === 'default' || state === 'selected' || inviteOpen;

    return (
        <AppShell>
            <PageHeader
                title="Participants"
                subtitle="People who can be invited to your meetings."
                actions={ (
                    <>
                        <Button caption="Export" icon={ DownloadIcon } fill="outline" color="secondary" />
                        <Button caption="Invite people" icon={ MailIcon } color="primary" onClick={ () => setState('invite') } />
                    </>
                ) }
            />
            <Panel background="surface-main" shadow cx="card">
                {checkedCount > 0 ? (
                    <div className="toolbar toolbar--selection" role="region" aria-label="Bulk actions">
                        <Text size="none" fontSize="14" lineHeight="18" fontWeight="600">{checkedCount} selected</Text>
                        <Button caption="Change role" size="30" fill="outline" color="secondary" />
                        <Button caption="Resend invitation" icon={ SendIcon } size="30" fill="outline" color="secondary" />
                        <Button caption="Remove" icon={ DeleteIcon } size="30" fill="outline" color="critical" />
                        <Button caption="Clear" size="30" fill="ghost" color="secondary" onClick={ () => setTableState((s) => ({ ...s, checked: [] })) } />
                    </div>
                ) : (
                    <div className="toolbar">
                        <div className="toolbar__search"><SearchInput value={ state === 'noresults' ? 'finance intern' : query } onValueChange={ setQuery } placeholder="Search by name, email or department" debounceDelay={ 300 } /></div>
                        <Button caption="Filters" icon={ FilterIcon } fill="outline" color="secondary" />
                        {state === 'noresults' && <Tag caption="Department: Finance" color="info" size="30" onClear={ () => {} } />}
                    </div>
                )}

                {state === 'loading' && <SkeletonRows rows={ 8 } cols={ 5 } />}
                {state === 'error' && <ErrorState icon={ ErrorIcon } title="We couldn't load participants" description="The directory is not responding. Existing invitations are not affected." reference="PRT-502-5E8A" onRetry={ () => setState('default') } />}
                {state === 'empty' && <EmptyState icon={ GroupIcon } title="No participants yet" description="Invite colleagues by email. They will get a link to join, and you can then add them to meetings." actionLabel="Invite people" onAction={ () => setState('invite') } secondaryLabel="Import from directory" />}
                {state === 'noresults' && <EmptyState icon={ SearchIcon } title="No participants found" description={ 'Nobody in Finance matches "finance intern". Check the spelling or clear the filter.' } actionLabel="Clear filters" onAction={ () => setState('default') } />}
                {tableVisible && (
                    <>
                        <div className="table-wrap" style={ { height: people.length * 48 + 60 } }>
                            <DataTable { ...view.getListProps() } getRows={ view.getVisibleRows } value={ tableState } onValueChange={ setTableState } columns={ columns } headerTextCase="upper" size="48" border={ false } showColumnsConfig={ false } />
                        </div>
                        <div className="table-foot">
                            <Text size="none" fontSize="14" lineHeight="18" color="secondary">Showing {people.length} of {people.length}</Text>
                            <Paginator value={ 1 } onValueChange={ () => {} } totalPages={ 1 } size="30" />
                        </div>
                    </>
                )}
            </Panel>

            {inviteOpen && <InviteDialog state={ state as InviteState } onClose={ () => setState('default') } onState={ (s) => setState(s as typeof state) } />}
            <DemoBar options={ PARTICIPANT_STATES } value={ state } onChange={ setState } />
        </AppShell>
    );
}
