import React, { Component } from 'react'

interface PropsType{
    content: string;
    id?: number;
    children?: React.ReactNode;
}

export default class ListItem extends Component<PropsType> {
    static defaultProps = {
        id: 1
    }
    constructor(props: PropsType){
        super(props);
    }
  render() {
    return (
        <div>
            {this.props.children}
            <li>{this.props.content}</li>
        </div>

  )};
}
