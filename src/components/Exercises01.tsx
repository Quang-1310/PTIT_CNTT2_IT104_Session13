import React, { Component } from 'react'

interface TypeState{
    name: string;
}

export default class Exercises01 extends Component<object,TypeState> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "Hoàng Minh Quang",
        };
    }
  render() {

    return (
      <div>
            <p>Họ và tên: {this.state.name}</p>
      </div>
    )
  }
}
