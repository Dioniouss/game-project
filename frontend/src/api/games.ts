import axios from 'axios';
import { Game } from '../types/game';

const api = axios.create({ baseURL: 'http://localhost:3000' });

export const getGames = async () => (await api.get<Game[]>('/games')).data;

export const startGame = async (id: string) => (await api.post(`/games/${id}/start`)).data;

export const syncGames = async () => (await api.post<Game[]>('/games/sync')).data;
