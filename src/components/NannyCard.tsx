import React from 'react';
import styled from 'styled-components';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { Nanny } from '../types';

const Card = styled.div`
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem;
  width: 300px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const NannyImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const NannyName = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
`;

const NannyDetails = styled.p`
  font-size: 1rem;
  color: #6c757d;
`;

const FavoriteButton = styled.button<{ isFavorite: boolean }>`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: transparent;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${props => props.isFavorite ? '#ffc107' : '#e0e0e0'};
`;

interface NannyCardProps {
  nanny: Nanny;
}

const NannyCard: React.FC<NannyCardProps> = ({ nanny, ...props }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { currentUser } = useAuth();

  const handleFavorite = () => {
    if (isFavorite(nanny.id)) {
      removeFavorite(nanny.id);
    } else {
      addFavorite(nanny);
    }
  };

  return (
    <Card {...props}>
      {currentUser && (
        <FavoriteButton onClick={handleFavorite} isFavorite={isFavorite(nanny.id)}>
          ★
        </FavoriteButton>
      )}
      <NannyImage src={nanny.image} alt={nanny.name} />
      <NannyName>{nanny.name}</NannyName>
      <NannyDetails>{nanny.location}</NannyDetails>
      <NannyDetails>Rating: {nanny.rating}</NannyDetails>
      <NannyDetails>${nanny.price}/hr</NannyDetails>
    </Card>
  );
};

export default NannyCard;
