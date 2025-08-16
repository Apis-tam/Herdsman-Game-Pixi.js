import { Graphics } from 'pixi.js';
import Animal from './Animal';

export default class Hero extends Graphics {
	private targetX: number = 0;
	private targetY: number = 0;
	private group: Animal[] = [];
	private heroSpeed: number = 0;
	private maxGroupSize: number = 0;

	constructor(x: number, y: number, heroSpeed: number, maxGroupSize: number) {
		super();
		this.beginFill(0xff0000);
		this.drawCircle(0, 0, 15);
		this.endFill();
		this.x = x;
		this.y = y;
		this.targetX = x;
		this.targetY = y;
		this.heroSpeed = heroSpeed;
		this.maxGroupSize = maxGroupSize;
	}

	set setTargetX(x: number) {
		this.targetX = x;
	}

	set setTargetY(y: number) {
		this.targetY = y;
	}

	get getGroup() {
		return this.group;
	}

	set setGroup(animals: Animal[]) {
		this.group = animals;
	}

	update() {
		const dx = this.targetX - this.x;
		const dy = this.targetY - this.y;
		const dist = Math.hypot(dx, dy);
		if (dist > 1) {
			this.x += (dx / dist) * this.heroSpeed;
			this.y += (dy / dist) * this.heroSpeed;
		}
	}

	tryCollect(animal: Animal) {
		if (!animal.isFollowing && this.group.length < this.maxGroupSize) {
			animal.setFollwing = true;
			this.group.push(animal);
		}
	}
}
