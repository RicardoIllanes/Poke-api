import { Pokemon, ApiError } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemon = async (query: string): Promise<Pokemon> => {
  // Normalize query to lowercase and trim whitespace
  const normalizedQuery = query.toLowerCase().trim();

  try {
    const response = await fetch(`${BASE_URL}/pokemon/${normalizedQuery}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Pokémon no encontrado. Por favor revisa el nombre o ID.');
      }
      throw new Error(`Error en la petición: ${response.statusText}`);
    }

    const data = await response.json();
    return data as Pokemon;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw { message: error.message } as ApiError;
    }
    throw { message: 'Ocurrió un error inesperado.' } as ApiError;
  }
};