// 16. create an Event Emitter

/*
There is Event Emitter in Node.js, Facebook once had its own implementation but now it is archived.

You are asked to create an Event Emitter Class

const emitter = new Emitter()
It should support event subscribing

const sub1  = emitter.subscribe('event1', callback1)
const sub2 = emitter.subscribe('event2', callback2)

// same callback could subscribe 
// on same event multiple times
const sub3 = emitter.subscribe('event1', callback1)
emit(eventName, ...args) is used to trigger the callbacks, with args relayed

emitter.emit('event1', 1, 2);
// callback1 will be called twice
Subscription returned by subscribe() has a release() method that could be used to unsubscribe

sub1.release()
sub3.release()
// now even if we emit 'event1' again, 
// callback1 is not called anymore
*/

class EventEmitter {
  // { [eventName: string]: Map<Function, number> }
  subscriptions = {};

  subscribe(eventName, callback) {
    // If new eventName, initialize callbacks map
    if (!(eventName in this.subscriptions)) {
      this.subscriptions[eventName] = new Map();
    }

    // Add callback to map, or increment subscription count for callback
    this.subscriptions[eventName].set(
      callback,
      (this.subscriptions[eventName].get(callback) || 0) + 1
    );

    return {
      release: () => {
        const subCount = this.subscriptions[eventName].get(callback);

        // Remove or decrement subscription count for callback
        if (subCount === 1) {
          this.subscriptions[eventName].delete(callback);

          if (!this.subscriptions[eventName].size) {
            delete this.subscriptions[eventName];
          }
        } else {
          this.subscriptions[eventName].set(callback, subCount - 1);
        }
      },
    };
  }

  emit(eventName, ...args) {
    if (!(eventName in this.subscriptions)) {
      return;
    }

    // Call each event callback for the number of times subscribed
    for (let [callback, subCount] of this.subscriptions[eventName].entries()) {
      while (subCount > 0) {
        callback(...args);
        subCount--;
      }
    }
  }
}
