import React, { Component } from 'react'

interface StateType{
  theme: string;
  language: string;
}

export default class App extends Component<object, StateType> {
  constructor(props: object){
    super(props)
    this.state = {
        theme: "Dark",
        language: "Vietnamese",
    }
  }
  render() {
    const { theme, language } = this.state;
    return (
      <div style={{backgroundColor: theme === "Light" ? "white" : "black",color: theme === "Light" ? "black" : "white", width:"100%", height:"100vh", margin:"0"}}>
        {theme === "Light" && language === "English" && (
          <h2>Nền: Light - Ngôn ngữ: English</h2>
        )}

        {theme === "Dark" && language === "Vietnamese" && (
          <h2>Nền: Dark - Ngôn ngữ: Tiếng Việt</h2>
        )}
      </div>
    );
  }
}
