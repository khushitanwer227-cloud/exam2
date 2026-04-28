cept

class StateManager {
  constructor() {
    this.state = {};
    this.subscribers = [];
  }

  // Similar to useState - set state and notify subscribers
  setState(key, value) {
    this.state[key] = value;
    this.notifySubscribers();
  }

  // Similar to useEffect - subscribe to state changes
  subscribe(callback) {
    this.subscribers.push(callback);
  }

  notifySubscribers() {
    this.subscribers.forEach(callback => callback(this.state));
  }

  getState(key) {
    return this.state[key];
  }
}

// Initialize state manager
const manager = new StateManager();
manager.setState('count', 0);

// Side effect: Log and display when count changes (similar to useEffect)
manager.subscribe((state) => {
  console.log(`Side Effect: Count updated to ${state.count}`);
  console.log(`Total Clicks: ${state.count}`);
  displayUI(state.count);
});

// Handler for increase count
function increaseCount() {
  const currentCount = manager.getState('count');
  manager.setState('count', currentCount + 1);
}

// Handler for reset
function resetCount() {
  manager.setState('count', 0);
}

// Display UI
function displayUI(count) {
  console.log('=====================================');
  console.log('     Question 2: State Management    ');
  console.log('   Managing State & Side Effects    ');
  console.log('=====================================');
  console.log(`Current Count: ${count}`);
  console.log('Commands: increaseCount() or resetCount()');
  console.log('=====================================\n');
}

// Initial display
displayUI(manager.getState('count'));

// Export for Node.js environment
module.exports = { manager, increaseCount, resetCount };