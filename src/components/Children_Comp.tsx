import React, { Component } from 'react'

interface PropsType{
    name: string;
}

export default class Children_Comp extends Component<PropsType> {
  render() {
    return (
      <>
        <h1>Họ và tên bên component con: {this.props.name}</h1>
      </>
    )
  }
}
