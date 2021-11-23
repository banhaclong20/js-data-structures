// Implement the Event Emitter in JS

// const button = document.querySelector('button')
// button.addEventListener("click", (event) => { // Do something with the event})
// So when we click on the button, the event will emit and the callback fires with the event

// In JS, am implementation of it might work like this:

// let n = 0;

// const event = new eventEmitter();

// event.subscribe('SUBCRIBE_THE_EVENT', (value) => (n = value));
// event.emit('SUBCRIBE_THE_EVENT', 10); // n = 10

// Implement by using ES6

class EventEmitter {
  constructor() {
    this._events = {};
  }

  subcribe(eventName, callback) {
    // Event name and the listener (handler)
    if (!this._events[eventName]) {
      this._events[eventName] = [];
    }

    this._events[eventName].push(callback);
  }

  emit(eventName, data) {
    if (!this._events[eventName]) {
      throw new Error(`Can't emit an event. Event ${eventName} doesn't exist`);
    }

    this._events[eventName].forEach((cb) => cb(data));
  }

  release(eventName, cbToRemove) {
    if (!this._events[name]) {
      throw new Error(
        `Can't remove a lintener. Event ${eventName} does not exist`
      );
    }

    this._events[eventName].filter((cb) => cb !== cbToRemove);
  }
}

// Testing
// Create an instance
const emitter = new EventEmitter();

const handleMyEvent = (data) => {
  return 'Your handle my event is return with this data: ', data;
};

const sub1 = emitter.subcribe('testEvent', handleMyEvent);
emitter.emit('testEvent', 99);
console.log(sub1);
