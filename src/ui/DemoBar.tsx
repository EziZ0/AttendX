import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MultiSwitch } from '@epam/uui';

export interface DemoOption<T extends string> {
    id: T;
    caption: string;
}

/**
 * Prototype-only state switcher. The selected state lives in the URL (?state=...)
 * so any screen/state combination can be linked or screenshotted directly.
 */
export function useDemoState<T extends string>(options: DemoOption<T>[]): [T, (value: T) => void] {
    const [params, setParams] = useSearchParams();
    const raw = params.get('state');
    const value = (options.find((o) => o.id === raw)?.id ?? options[0].id) as T;
    const set = (next: T) =>
        setParams(
            (prev) => {
                const n = new URLSearchParams(prev);
                n.set('state', next);
                return n;
            },
            { replace: true },
        );
    return [value, set];
}

interface DemoBarProps<T extends string> {
    options: DemoOption<T>[];
    value: T;
    onChange: (value: T) => void;
    label?: string;
}

export function DemoBar<T extends string>({ options, value, onChange, label = 'Prototype state' }: DemoBarProps<T>) {
    return (
        <div className="demo-bar" role="region" aria-label="Prototype state switcher">
            <span className="demo-bar__label">{label}</span>
            <div className="demo-bar__switch">
                <MultiSwitch<T> size="30" items={ options.map((o) => ({ id: o.id, caption: o.caption })) } value={ value } onValueChange={ onChange } />
            </div>
        </div>
    );
}
