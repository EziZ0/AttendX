import React from 'react';
import { Panel, Text } from '@epam/uui';
import { CalendarIcon, GroupIcon, LocationIcon } from '../../icons';

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
    return (
        <div className="auth">
            <aside className="auth__brand">
                <div className="auth__brand-inner">
                    <div className="brand brand--light">
                        <span className="brand__mark"><CalendarIcon /></span>
                        <Text size="none" fontSize="20" lineHeight="24" fontWeight="600" color="white">Meetings Portal</Text>
                    </div>
                    <Text size="none" fontSize="36" lineHeight="42" fontWeight="600" color="white">Plan meetings. Book rooms. Keep everyone in sync.</Text>
                    <ul className="auth__points">
                        <li><CalendarIcon /><Text size="none" fontSize="16" lineHeight="24" color="white">One calendar for every meeting you host or attend</Text></li>
                        <li><LocationIcon /><Text size="none" fontSize="16" lineHeight="24" color="white">Real-time room availability across buildings</Text></li>
                        <li><GroupIcon /><Text size="none" fontSize="16" lineHeight="24" color="white">Invitations and responses in a single place</Text></li>
                    </ul>
                </div>
            </aside>
            <section className="auth__panel">
                <Panel background="surface-main" shadow cx="auth__card">
                    <div className="auth__card-body">
                        <div className="auth__heading">
                            <Text size="none" fontSize="24" lineHeight="30" fontWeight="600" rawProps={ { role: 'heading', 'aria-level': 1 } }>{title}</Text>
                            {subtitle && <Text size="none" fontSize="14" lineHeight="18" color="secondary">{subtitle}</Text>}
                        </div>
                        {children}
                    </div>
                </Panel>
            </section>
        </div>
    );
}
