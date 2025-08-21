import React, { Component } from 'react'
import Children_Comp from './Children_Comp';

interface StateType{
    name: string;
}

export default class Parent_Comp extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "Hoàng Minh Quang",
        }
    }
  render() {
    return (
      <>
      <h1>Họ và tên  bên component cha: {this.state.name}</h1>
      <Children_Comp name={this.state.name}/>
      </>
    )
  }
}
