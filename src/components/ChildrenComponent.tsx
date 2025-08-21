import React, { Component } from 'react'

interface PropsType{
    id: number;
    productName: string;
    price: number;
    quatity: number;
}

export default class ChildrenComponent extends Component<PropsType> {
  render() {
    return (
      <div>
        <h1>Dữ liệu trong component con:</h1>
        <p>ID: {this.props.id}</p>
        <p>Product name: {this.props.productName}</p>
        <p>Price: {this.props.price}</p>
        <p>Quantity: {this.props.quatity}</p>
      </div>
    )
  }
}
