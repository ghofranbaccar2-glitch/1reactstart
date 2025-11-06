import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "ghofran baccar",
        bio: "I am a passionate software developer who loves React!",
        imgSrc: process.env.PUBLIC_URL + "/image.png", 
        profession: "Web Developer",
      },
      shows: false,
      secondsElapsed: 0,
    };
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  startTimer = () => {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        secondsElapsed: prev.secondsElapsed + 1,
      }));
    }, 1000);
  };

  stopTimer = () => {
    clearInterval(this.interval);
  };

  toggleShow = () => {
    this.setState(
      (prevState) => ({ shows: !prevState.shows }),
      () => {
        if (this.state.shows) {
        
          this.setState({ secondsElapsed: 0 });
          this.startTimer();
        } else { 
          this.stopTimer();
        }
      }
    );
  };

  render() {
    const { person, shows, secondsElapsed } = this.state;

    return (
      <div className="App">
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile-card">
            <img src={person.imgSrc} alt={person.fullName} />
            <h1>{person.fullName}</h1>
            <h3>{person.profession}</h3>
            <p>{person.bio}</p>
            <h4>Visible for: {secondsElapsed} seconds</h4>
          </div>
        )}
      </div>
    );
  }
}

export default App;
