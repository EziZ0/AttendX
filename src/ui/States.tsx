import React from 'react';
import { Button, Panel, Spinner, Text, TextPlaceholder } from '@epam/uui';
import type { Icon } from '@epam/uui-core';
import { RefreshIcon } from '../icons';

interface EmptyStateProps {
    icon: Icon;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    secondaryLabel?: string;
    onSecondary?: () => void;
    compact?: boolean;
}

/** UUI "Default" empty state: explain what is missing, offer the next step. */
export function EmptyState({ icon: IconComp, title, description, actionLabel, onAction, secondaryLabel, onSecondary, compact }: EmptyStateProps) {
    return (
        <div className={ `state${compact ? ' state--compact' : ''}` } role="status">
            <div className="state__art"><IconComp /></div>
            <Text size="none" fontSize="20" lineHeight="24" fontWeight="600">{title}</Text>
            <Text size="none" fontSize="14" lineHeight="18" color="secondary" cx="state__text">{description}</Text>
            {(actionLabel || secondaryLabel) && (
                <div className="state__actions">
                    {actionLabel && <Button caption={ actionLabel } color="primary" onClick={ onAction } />}
                    {secondaryLabel && <Button caption={ secondaryLabel } color="secondary" fill="outline" onClick={ onSecondary } />}
                </div>
            )}
        </div>
    );
}

interface ErrorStateProps {
    icon: Icon;
    title?: string;
    description?: string;
    reference?: string;
    onRetry?: () => void;
    compact?: boolean;
}

export function ErrorState({ icon: IconComp, title = 'Something went wrong', description = 'We could not load this content. Check your connection and try again.', reference, onRetry, compact }: ErrorStateProps) {
    return (
        <div className={ `state state--error${compact ? ' state--compact' : ''}` } role="alert">
            <div className="state__art state__art--error"><IconComp /></div>
            <Text size="none" fontSize="20" lineHeight="24" fontWeight="600">{title}</Text>
            <Text size="none" fontSize="14" lineHeight="18" color="secondary" cx="state__text">{description}</Text>
            {reference && <Text size="none" fontSize="12" lineHeight="18" color="tertiary">Reference: {reference}</Text>}
            {onRetry && (
                <div className="state__actions">
                    <Button caption="Try again" icon={ RefreshIcon } color="primary" onClick={ onRetry } />
                </div>
            )}
        </div>
    );
}

/** Centered spinner for whole-section loads (UUI: use skeletons for pages, spinners for actions). */
export function SectionSpinner({ label }: { label: string }) {
    return (
        <div className="state state--compact" role="status" aria-live="polite">
            <div className="spinner-box"><Spinner /></div>
            <Text size="none" fontSize="14" lineHeight="18" color="secondary">{label}</Text>
        </div>
    );
}

/** Skeleton rows for lists and tables. Keeps the layout stable so nothing jumps when data arrives. */
export function SkeletonRows({ rows = 6, cols = 4 }: { rows?: number; cols?: number }) {
    return (
        <div className="skeleton" role="status" aria-busy="true" aria-label="Loading">
            {Array.from({ length: rows }).map((_, r) => (
                <div className="skeleton__row" key={ r } style={ { gridTemplateColumns: `2fr repeat(${cols - 1}, 1fr)` } }>
                    {Array.from({ length: cols }).map((__, c) => (
                        <TextPlaceholder key={ c } wordsCount={ c === 0 ? 4 : 2 } />
                    ))}
                </div>
            ))}
        </div>
    );
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
    return (
        <Panel background="surface-main" shadow cx="card" rawProps={ { 'aria-busy': 'true', role: 'status', 'aria-label': 'Loading' } }>
            <div className="card__body">
                <TextPlaceholder wordsCount={ 3 } />
                {Array.from({ length: lines }).map((_, i) => <TextPlaceholder key={ i } wordsCount={ 6 } />)}
            </div>
        </Panel>
    );
}
