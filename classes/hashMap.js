import Bucket from "./bucket.js";
import Entry from "./entry.js";

export default class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = Array(capacity).fill(null);
    this.length = 0;
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  checkLoadFactor() {
    const isTimeToGrowBuckets = this.length / this.capacity > this.loadFactor;
    if (!isTimeToGrowBuckets) {
      return;
    }

    // Double capacity
    this.capacity *= 2;

    // Create a new buckets array and redistribute entries
    const newBuckets = Array(this.capacity).fill(null);
    for (const bucket of this.buckets) {
      if (!bucket) {
        continue;
      }

      let currEntry = bucket.firstEntry;
      while (currEntry) {
        const key = currEntry.key;
        const value = currEntry.value;
        const hashCode = this.hash(key);
        const newEntry = new Entry(key, value);

        if (!newBuckets[hashCode]) {
          const newBucket = new Bucket();
          newBucket.addEntry(newEntry);
          newBuckets[hashCode] = newBucket;
        } else {
          newBuckets[hashCode].addEntry(newEntry);
        }

        currEntry = currEntry.nextEntry;
      }
    }

    this.buckets = newBuckets;
  }

  set(key, value) {
    const hashCode = this.hash(key);
    let bucket = this.buckets[hashCode];

    if (!bucket) {
      const newBucket = new Bucket();
      const newEntry = new Entry(key, value);
      newBucket.addEntry(newEntry);
      this.buckets[hashCode] = newBucket;
      this.length++;
      this.checkLoadFactor();
      return;
    }

    const entry = bucket.findEntry(key);
    if (!entry) {
      const newEntry = new Entry(key, value);
      bucket.addEntry(newEntry);
      this.length++;
      this.checkLoadFactor();
      return;
    }

    entry.value = value;
    return;
  }

  get(key) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];
    if (!bucket) {
      return null;
    }

    const entry = bucket.findEntry(key);
    if (!entry) {
      return null;
    }

    return entry;
  }

  has(key) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];
    const entry = bucket.findEntry(key);
    if (!entry) {
      return false;
    }

    return true;
  }

  remove(key) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];

    if (!bucket) {
      return false;
    }

    const isRemoved = bucket.removeEntry(key);

    if (isRemoved) {
      this.length -= 1;
    }

    return isRemoved;
  }

  length() {
    return this.length;
  }

  clear() {
    this.buckets = Array(this.capacity);
    this.length = 0;
  }

  keys() {
    const keys = [];
    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currEntry = bucket.getFirstEntry();
        while (currEntry) {
          keys.push(currEntry.key);
          currEntry = currEntry.nextEntry;
        }
      }
    });

    return keys;
  }

  values() {
    const values = [];
    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currEntry = bucket.getFirstEntry();
        while (currEntry) {
          values.push(currEntry.value);
          currEntry = currEntry.nextEntry;
        }
      }
    });

    return values;
  }

  entries() {
    const entries = [];
    this.buckets.forEach((bucket) => {
      if (bucket) {
        let currEntry = bucket.getFirstEntry();
        while (currEntry) {
          const entry = [currEntry.key, currEntry.value];
          entries.push(entry);
          currEntry = currEntry.nextEntry;
        }
      }
    });

    return entries;
  }
}
