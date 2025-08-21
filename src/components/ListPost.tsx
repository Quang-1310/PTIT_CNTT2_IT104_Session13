import React, { Component } from 'react'
import DetailPost from './DetailPost';

interface Post{
    id: number;
    title: string;
    content: string;
    author: string;
}

interface StateType{
    posts: Post[];
}

export default class ListPost extends Component<object, StateType> {
    constructor(props:object){
        super(props);
        this.state = {
            posts: [
                {id: 1, title: "Tai sao nen hoc ReactJS", content: "Hoc ReactJS de di làm", author: "David"},
                {id: 2, title: "Props trong ReactJS", content: "Props giup truyen du lieu tu component con xuống component cha", author: "Linda"},
                {id: 3, title: "State trong ReactJS là gì?", content: "State giup tru trang thai du lieu ben trong mot component", author: "David"}
            ]
        }
    }
  render() {
    return (
      <>
      <DetailPost posts={this.state.posts}/>
      </>
    )
  }
}
