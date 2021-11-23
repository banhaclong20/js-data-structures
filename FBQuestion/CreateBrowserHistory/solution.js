class BrowserHistory {
  /**
   * @param {string} url
   * if url is set, it means new tab with url
   * otherwise, it is empty new tab
   */
  constructor(url) {
    this.history = [];
    this.pointer = 0;
    if (url !== undefined) {
      this.history.push(url);
    }
  }
  /**
   * @param { string } url
   */
  visit(url) {
    this.history.length = this.pointer + 1;
    this.history.push(url);
    this.pointer++;
  }

  /**
   * @return {string} current url
   */
  get current() {
    return this.history[this.pointer];
  }

  // go to previous entry
  goBack() {
    this.pointer = Math.max(0, --this.pointer);
  }

  // go to next visited url
  forward() {
    this.pointer = Math.min(this.history.length - 1, ++this.pointer);
  }
}
