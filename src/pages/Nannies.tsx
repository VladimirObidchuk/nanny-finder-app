import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import NannyCard from '../components/NannyCard';
import { Nanny } from '../types';

const NanniesContainer = styled.div`
  padding: 2rem;
`;

const NanniesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
`;

const Nannies: React.FC = () => {
  const [nannies, setNannies] = useState<Nanny[]>([]);

  useEffect(() => {
    const fetchNannies = async () => {
      const response = await fetch('/nannies.json');
      const data = await response.json();
      setNannies(data);
    };

    fetchNannies();
  }, []);

  return (
    <NanniesContainer>
      <NanniesGrid>
        {nannies.map((nanny: Nanny) => (
          <NannyCard key={nanny.id} nanny={nanny} />
        ))}
      </NanniesGrid>
    </NanniesContainer>
  );
};

export default Nannies;
