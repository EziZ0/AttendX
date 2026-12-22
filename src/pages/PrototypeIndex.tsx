import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Panel, Tag, Text } from '@epam/uui';
import { screens } from '../screens';
import { CalendarIcon } from '../icons';

export function PrototypeIndex() {
    const navigate = useNavigate();
    const areas = Array.from(new Set(screens.map((s) => s.area)));
    const total = screens.reduce((n, s) => n + s.states.length, 0);

    return (
        <div className="index">
            <header className="index__head">
                <div className="brand"><span className="brand__mark"><CalendarIcon /></span><Text size="none" fontSize="20" lineHeight="24" fontWeight="600">Meetings Portal</Text></div>
                <Text size="none" fontSize="36" lineHeight="42" fontWeight="600">UUI prototype</Text>
                <Text size="none" fontSize="16" lineHeight="24" color="secondary" cx="index__lead">
                    {screens.length} screens and {total} states built with the EPAM UUI Promo theme. Nothing here saves data: each screen has a state switcher at the bottom, and every state also has its own link below.
                </Text>
                <div className="index__cta">
                    <Button caption="Start at sign in" color="primary" onClick={ () => navigate('/auth/sign-in') } />
                    <Button caption="Host dashboard" fill="outline" color="secondary" onClick={ () => navigate('/host') } />
                    <Button caption="Employee dashboard" fill="outline" color="secondary" onClick={ () => navigate('/employee') } />
                </div>
            </header>

            {areas.map((area) => (
                <section key={ area } className="index__area" aria-labelledby={ `area-${area}` }>
                    <Text size="none" fontSize="20" lineHeight="24" fontWeight="600" rawProps={ { id: `area-${area}`, role: 'heading', 'aria-level': 2 } }>{area}</Text>
                    <div className="grid grid--2">
                        {screens.filter((s) => s.area === area).map((s) => (
                            <Panel key={ s.path } background="surface-main" shadow cx="card">
                                <div className="card__body">
                                    <div className="card__head card__head--flush">
                                        <Text size="none" fontSize="18" lineHeight="24" fontWeight="600">{s.title}</Text>
                                        <Button caption="Open" size="24" fill="outline" color="primary" onClick={ () => navigate(s.path) } />
                                    </div>
                                    <Text size="none" fontSize="14" lineHeight="18" color="secondary">{s.description}</Text>
                                    <div className="tags">
                                        {s.states.map((st) => <Tag key={ st.id } caption={ st.caption } size="24" onClick={ () => navigate(`${s.path}${s.path.includes('?') ? '&' : '?'}state=${st.id}`) } />)}
                                    </div>
                                </div>
                            </Panel>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
