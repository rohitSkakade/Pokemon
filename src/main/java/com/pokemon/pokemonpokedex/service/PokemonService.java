package com.pokemon.pokemonpokedex.service;

import com.pokemon.pokemonpokedex.model.Pokemon;
// Autowired removed
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class PokemonService {

    private final RestTemplate restTemplate;
    private final String POKEAPI_URL = "https://pokeapi.co/api/v2/pokemon/";

    public PokemonService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Cacheable(value = "pokemons", key = "#name.toLowerCase()")
    public Pokemon getPokemon(String name) {
        try {
            return restTemplate.getForObject(POKEAPI_URL + name.toLowerCase(), Pokemon.class);
        } catch (HttpClientErrorException.NotFound e) {
            throw new RuntimeException("Pokemon not found: " + name);
        } catch (Exception e) {
            throw new RuntimeException("Error fetching data from PokeAPI", e);
        }
    }
}
