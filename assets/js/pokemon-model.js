/**
 * Classe que representa um Pokémon
 * Armazena todas as informações necessárias para exibição nos cards e no modal
 */
class Pokemon {
    // Número do Pokémon (ID na PokeAPI)
    number = 0;

    // Nome do Pokémon
    name = "";

    // Tipo principal do Pokémon (usado para cores do card)
    type = "";

    // Array com todos os tipos do Pokémon
    types = [];

    // URL da imagem do Pokémon
    photo = "";

    // Altura do Pokémon em metros (para modal)
    height = 0;

    // Peso do Pokémon em kg (para modal)
    weight = 0;

    // Habilidades do Pokémon (para modal)
    abilities = [];

    /**
     * Retorna uma string com todos os tipos do Pokémon separados por vírgula
     */
    getTypesFormatted() {
        return this.types.join(", ");
    }

    /**
     * Retorna uma string com todas as habilidades do Pokémon separados por vírgula
     */
    getAbilitiesFormatted() {
        return this.abilities.join(", ");
    }
}