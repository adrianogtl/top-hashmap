export default class Bucket {
  constructor() {
    this.firstEntry = null;
  }

  getFirstEntry() {
    return this.firstEntry;
  }

  getLastEntry() {
    let lastEntry = this.getFirstEntry();
    if (!lastEntry) {
      return null;
    }

    while (lastEntry.nextEntry !== null) {
      lastEntry = lastEntry.nextEntry;
    }

    return lastEntry;
  }

  addEntry(entry) {
    if (!this.firstEntry) {
      this.firstEntry = entry;
      return;
    }

    let lastEntry = this.getLastEntry();
    lastEntry.nextEntry = entry;
  }

  removeEntry(key) {
    const firstEntry = this.getFirstEntry();
    if (!firstEntry) {
      return false;
    }

    if (firstEntry.key === key) {
      this.firstEntry = this.firstEntry.nextEntry;
      return true;
    }

    // If next entry key is the entry to remove, point to the next next entry
    let currEntry = firstEntry;
    while (currEntry.nextEntry) {
      if (currEntry.nextEntry.key === key) {
        const nextEntry = currEntry.nextEntry;
        currEntry.nextEntry = nextEntry.nextEntry;
        return true;
      }
      currEntry = currEntry.nextEntry;
    }

    return false;
  }

  findEntry(key) {
    let currEntry = this.getFirstEntry();

    while (currEntry !== null) {
      if (currEntry.key === key) {
        return currEntry;
      }
      currEntry = currEntry.nextEntry;
    }

    return false;
  }
}
