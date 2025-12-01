import React from 'react';
import styled from 'styled-components';
import { useFavorites } from '../context/FavoritesContext';
import NannyCard from '../components/NannyCard';
import { Nanny } from '../types';

const FavoritesContainer = styled.div`
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const NannyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
`;

const EmptyMessage = styled.p`
  text-align: center;
  font-size: 1.2rem;
  margin-top: 2rem;
`;

const Favorites: React.FC = () => {
  const { favorites } = useFavorites();

  return (
    <FavoritesContainer>
      <Title>Your Favorite Nannies</Title>
      {favorites.length > 0 ? (
        <NannyGrid>
          {favorites.map((nanny: Nanny) => (
            <NannyCard key={nanny.id} nanny={nanny} />
          ))}
        </NannyGrid>
      ) : (
        <EmptyMessage>You haven't added any nannies to your favorites yet.</EmptyMessage>
      )}
    </FavoritesContainer>
  );
};

export default Favorites;
