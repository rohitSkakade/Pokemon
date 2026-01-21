package com.pokemon.pokemonpokedex.model;

import lombok.Data;
import java.util.List;

@Data
public class Pokemon {
    private String name;
    private int id;
    private int height;
    private int weight;
    private Sprites sprites;
    private List<TypeEntry> types;
    private List<StatEntry> stats;

    @Data
    public static class Sprites {
        private String front_default;
        private Other other;

        @Data
        public static class Other {
            private DreamWorld dream_world;

            @Data
            public static class DreamWorld {
                private String front_default;
            }
        }
    }

    @Data
    public static class TypeEntry {
        private int slot;
        private Type type;

        @Data
        public static class Type {
            private String name;
            private String url;
        }
    }

    @Data
    public static class StatEntry {
        private int base_stat;
        private Stat stat;

        @Data
        public static class Stat {
            private String name;
        }
    }
}
