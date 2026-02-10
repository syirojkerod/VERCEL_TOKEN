class RegistrationForm {
  constructor({
    name,
    gender,
    birthPlace,
    birthDate,
    address,
    schoolOrigin,
    nis,
    nisn,
    contact,
    submittedAt,
  }) {
    this.name = name;
    this.gender = gender;
    this.birthPlace = birthPlace;
    this.birthDate = birthDate;
    this.address = address;
    this.schoolOrigin = schoolOrigin;
    this.nis = nis;
    this.nisn = nisn;
    this.contact = contact;
    this.submittedAt = submittedAt;
  }
}

module.exports = RegistrationForm;