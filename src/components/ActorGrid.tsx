import React from 'react';
import { Actor } from '../data/mockData';
import { ActorCard } from './ActorCard';

type Props = {
    actors: Actor[];
    onRemoveActor: (id: number) => void;
};

export const ActorGrid: React.FC<Props> = ({ actors, onRemoveActor }) => {
    return (
        <div className="actor-grid">
            {actors.map(actor => (
                <ActorCard
                    key={actor.id}
                    actor={actor}
                    onRemove={onRemoveActor}
                />
            ))}
        </div>
    );
};
