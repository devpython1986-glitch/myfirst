import React, { Component } from "react";
import { Child } from "./Child";
export class Parent extends Component {
	constructor(props) {
		super(props);

		this.state = {
			numberOfChild: 0,
		};
		this.createChild = this.createChild.bind(this);
		this.resetChild = this.resetChild.bind(this);
	}

	createChild() {
		this.setState({ numberOfChild: this.state.numberOfChild + 1 });
	}
	resetChild() {
		this.setState({ numberOfChild: 0 });
	}
	render() {
		let childList = [];
		for (let i = 0; i < this.state.numberOfChild; i++) {
			childList.push(<Child id={i}> </Child>);
		}
		return (
			<div>
				<button onClick={this.createChild}> Create Child </button>{" "}
				<button onClick={this.resetChild}> Reset Child </button> {childList}{" "}
			</div>
		);
	}
}
