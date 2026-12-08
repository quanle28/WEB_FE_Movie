import React from 'react';
import { Actor } from '../data/mockData';
import {Link} from "react-router-dom";

type Props = {
    actor: Actor;
    onRemove: (id: number) => void;
};

export const ActorCard: React.FC<Props> = ({ actor, onRemove }) => {
    return (
        <div className="actor-card">
            <Link to={`/dien-vien/${actor.slug}`} className="actor-card__link">
                <div className="actor-card__image">
                    <img src={actor.image} alt={actor.name} loading="lazy" />
                    <div className="actor-card__overlay">
                        <span>{actor.name}</span>
                    </div>
                </div>
            </Link>

            <button
                className="actor-card__remove"
                onClick={() => onRemove(actor.id)}
            >
                <i className="fa-solid fa-trash-can"></i> Xoá
            </button>
        </div>
    );
};
