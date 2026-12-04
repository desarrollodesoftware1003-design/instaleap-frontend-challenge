import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';

export interface Personaje {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: {
        name: string;
        url: string;
    };
    location: {
        name: string;
        url: string;
    };
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export interface RespuestaPersonajes {
    results: Personaje[];
}

export interface Episodio {
    id: number;
    name: string;
    air_date: string;
    episode: string;
    characters: string[];
    url: string;
    created: string;
}

export interface RespuestaEpisodios {
    results: Episodio[];
}

export interface Ubicacion {
    id: number;
    name: string;
    type: string;
    dimension: string;
    residents: string[];
    url: string;
    created: string;
}

export interface RespuestaUbicaciones {
    results: Ubicacion[];
}

@Service()
export class RickMorty {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'https://rickandmortyapi.com/api';

    personajes = signal<Personaje[]>([]);
    loading = signal<boolean>(false);
    errorMessage = signal<string | null>(null);
    estadoSeleccionado = signal<string>('');
    recursoSeleccionado = signal<string>('character');
    episodios = signal<Episodio[]>([]);
    ubicaciones = signal<Ubicacion[]>([]);

    private peticionActual: Subscription | null = null;

    obtenerPersonajes() {
        const estado = this.estadoSeleccionado();
        if (estado) {
            return this.http.get<RespuestaPersonajes>(
                this.apiUrl + '/character',
                {
                    params: { status: estado }
                }
            );
        }

        return this.http.get<RespuestaPersonajes>(
            this.apiUrl + '/character'
        );
    }

    cargarPersonajes() {
        this.peticionActual?.unsubscribe();
        this.loading.set(true);
        this.errorMessage.set(null);
        this.peticionActual = this.obtenerPersonajes().subscribe({
            next: (respuesta) => {
                this.personajes.set(respuesta.results)
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
                this.errorMessage.set('No se pudieron cargar los personajes')
            }
        });
    }

    obtenerEpisodios() {
        return this.http.get<RespuestaEpisodios>(
            this.apiUrl + '/episode'
        )
    }

    cargarEpisodios() {
        this.peticionActual?.unsubscribe();
        this.loading.set(true);
        this.errorMessage.set(null);

        this.peticionActual = this.obtenerEpisodios().subscribe({
            next: (respuesta) => {
                this.episodios.set(respuesta.results);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
                this.errorMessage.set('No se pudieron cargar los episodios');
            }
        });
    }

    obtenerUbicaciones() {
        return this.http.get<RespuestaUbicaciones>(
            this.apiUrl + '/location'
        )
    }

    cargarUbicaciones() {
        this.peticionActual?.unsubscribe();
        this.loading.set(true);
        this.errorMessage.set(null);

        this.peticionActual = this.obtenerUbicaciones().subscribe({
            next: (respuesta) => {
                this.ubicaciones.set(respuesta.results);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
                this.errorMessage.set('No se pudieron cargar las ubicaciones');
            }
        });
    }

}