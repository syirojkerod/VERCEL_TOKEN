class RegistrationForm {
  constructor(name, address, parentName, parentPhone, registrationDate) {
    this.name = name;
    this.address = address;
    this.parentName = parentName;
    this.parentPhone = parentPhone;
    this.registrationDate = registrationDate;
  }
}

module.exports = RegistrationForm;