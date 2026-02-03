class Achievement {
  constructor(id, competitionName, ranking, year, photo) {
    this.id = id;
    this.competitionName = competitionName;
    this.ranking = ranking;
    this.year = year;
    this.photo = photo;
  }

  static compare(achievement1, achievement2) {
    if (achievement1.year !== achievement2.year) {
      return achievement2.year - achievement1.year;
    }
    return achievement1.competitionName.localeCompare(achievement2.competitionName);
  }
}

module.exports = Achievement;