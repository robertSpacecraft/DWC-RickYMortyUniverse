/**
 * Model class for Rick and Morty Character
 */
export class Character {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.status = data.status;
    this.species = data.species;
    this.gender = data.gender;
    this.image = data.image;
    this.origin = data.origin?.name || 'Unknown';
    this.location = data.location?.name || 'Unknown';
  }
}
