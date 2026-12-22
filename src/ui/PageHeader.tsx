import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LinkButton, Text } from '@epam/uui';
import { BackIcon } from '../icons';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actions?: React.ReactNode;
    backTo?: { label: string; path: string };
}

export function PageHeader({ title, subtitle, actions, backTo }: PageHeaderProps) {
    const navigate = useNavigate();
    return (
        <div className="page-header">
            <div className="page-header__text">
                {backTo && <LinkButton icon={ BackIcon } caption={ backTo.label } size="30" onClick={ () => navigate(backTo.path) } />}
                <Text size="none" fontSize="24" lineHeight="30" fontWeight="600" rawProps={ { role: 'heading', 'aria-level': 1 } }>{title}</Text>
                {subtitle && <Text size="none" fontSize="14" lineHeight="18" color="secondary">{subtitle}</Text>}
            </div>
            {actions && <div className="page-header__actions">{actions}</div>}
        </div>
    );
}
