import { Graphics } from 'pixi.js';

export class Yard extends Graphics {
	constructor(x: number, y: number, size: number) {
		super();
		this.beginFill(0xffff00);
		this.drawRect(0, 0, size, size);
		this.endFill();
		this.x = x;
		this.y = y;
	}
}
