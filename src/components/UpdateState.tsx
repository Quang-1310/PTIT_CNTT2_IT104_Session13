import React, { Component } from 'react'

interface StateType{
    name: string
}

export default class UpdateState extends Component<object, StateType> {
    constructor(props:object){
        super(props);
        this.state = {
            name: "Rikkei Academy"
        }
    }

    handleClick = () => {
        this.setState({
            name: "Rikkei Soft",
        })
    }

  render() {
    return (
      <div>
        <h1>Tên công ty: {this.state.name}</h1>
        <button onClick={this.handleClick}>Change</button>
      </div>
    )
  }
}
