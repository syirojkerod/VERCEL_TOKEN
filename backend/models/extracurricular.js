class Extracurricular {
  constructor(id, name, description, photo) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.photo = photo;
  }

  static compare(act1, act2) {
    return act1.name.localeCompare(act2.name);
  }
}

module.exports = Extracurricular;