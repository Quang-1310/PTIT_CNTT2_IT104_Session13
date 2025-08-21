import React, { Component } from 'react'

interface StateType {
    newChange: string;
}

export default class Input extends Component<object, StateType> {
    constructor(props: object) {
        super(props);
        this.state = {
            newChange: "",
        };
  }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            newChange: event.target.value
        });
    }
  render() {


    return (
      <div>
        <h1>Dữ liệu: {this.state.newChange}</h1>
        <input onChange={this.handleChange} type="text" />
      </div>
    )
  }
}
