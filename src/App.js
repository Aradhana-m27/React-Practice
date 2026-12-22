import React, { Component } from 'react';
import './App.css';
import FRParentInput from './components/FRParentInput';
// import RefsDemo from './components/RefsDemo';
// import FocusInput from './components/FocusInput';

class App extends Component {
  render() {
    return (
      <div className="App">
        <FRParentInput />
        {/* <FocusInput /> */}
        {/* <RefsDemo /> */}
      </div>
    );
  }
}

export default App;