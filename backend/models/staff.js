class Staff {
  constructor(id, name, position, photo) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.photo = photo;
  }

  static compare(staff1, staff2) {
    return staff1.name.localeCompare(staff2.name);
  }
}

module.exports = Staff;