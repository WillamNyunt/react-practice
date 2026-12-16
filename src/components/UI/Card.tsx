import type { PropsWithChildren } from 'react';
import './Card.scss';

function Card({ children }: PropsWithChildren) {
    return (
        <div className="card">
            {children}
        </div>
    );
}

export default Card
