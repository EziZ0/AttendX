import React from 'react';
import { ModalBlocker, ModalFooter, ModalHeader, ModalWindow } from '@epam/uui';

interface DialogProps {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    footer: React.ReactNode;
    width?: number;
}

/**
 * Inline UUI modal. The prototype renders the modal parts directly (instead of via the
 * ModalContext service) so a dialog can be opened from a URL state for review.
 */
export function Dialog({ title, onClose, children, footer, width = 480 }: DialogProps) {
    return (
        <ModalBlocker key="dialog" isActive zIndex={ 1000 } abort={ onClose } success={ onClose } parameters={ {} } rawProps={ { role: 'dialog', 'aria-modal': true, 'aria-label': title } }>
            <ModalWindow width={ width }>
                <ModalHeader title={ title } onClose={ onClose } borderBottom />
                <div className="dialog__body">{children}</div>
                <ModalFooter borderTop>{footer}</ModalFooter>
            </ModalWindow>
        </ModalBlocker>
    );
}
