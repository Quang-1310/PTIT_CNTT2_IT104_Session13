import React, { Component } from 'react'

interface TypeState{
    id: number;
    name: string;
    dateBirth: string;
    address: string;
}

export default class Exercises02 extends Component<object, TypeState> {
    constructor(props: object){
        super(props);
        this.state = {
            id: 1,
            name: "Hoàng Minh Quang",
            dateBirth: "13/10/2006",
            address: "Thanh Xuân - Hà Nội"
        }
    }
  render() {
    return (
      <>
      <p>ID: {this.state.id}</p>
      <p>Tên: {this.state.name}</p>
      <p>Ngày sinh: {this.state.dateBirth}</p>
      <p>Địa chỉ: {this.state.address}</p>
      </>
    )
  }
}
