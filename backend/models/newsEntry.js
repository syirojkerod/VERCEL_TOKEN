class NewsEntry {
  constructor(id, title, content, date) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.date = date;
  }

  static compare(news1, news2) {
    return news2.date - news1.date;
  }
}

module.exports = NewsEntry;