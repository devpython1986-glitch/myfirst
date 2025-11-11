import React, { Component } from "react";

export class Child extends Component {
	constructor(props) {
		super(props);

		this.state = {
			counter: 0,
		};
		this.incrementValue = this.incrementValue.bind(this);
	}
	incrementValue() {
		this.setState({
			counter: this.state.counter + 1,
		});
	}
	render() {
		console.log(this.props.keyProp);
		return (
			<div key={this.props.id}>
				{this.state.counter}
				<button onClick={this.incrementValue}>Increment</button>
			</div>
		);
	}
}
