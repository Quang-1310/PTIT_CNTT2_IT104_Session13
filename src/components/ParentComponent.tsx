import React, { Component } from 'react'
import ChildrenComponent from './ChildrenComponent';

interface StateType{
    id: number;
    productName: string;
    price: number;
    quantity: number;
}

export default class ParentComponent extends Component<object, StateType> {
    constructor(props: object){
        super(props)
        this.state = {
            id: 1,
            productName: "Bưởi ba roi",
            price: 12,
            quantity: 6,
        }
    }
  render() {
    return (
      <>
      <ChildrenComponent id={this.state.id} productName={this.state.productName} price={this.state.price} quatity={this.state.quantity}/>
      </>
    )
  }
}
