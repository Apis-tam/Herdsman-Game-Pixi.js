import { Graphics } from 'pixi.js';
import Hero from './Hero';

export default class Animal extends Graphics {
	private following: boolean = false;

	private speed: number = 0;
	private moveTimer: number = 0;
	private moveDuration: number = 0;
	private moveAngle: number = 0;

	constructor(x: number, y: number, speed: number) {
		super();
		this.beginFill(0xffffff);
		this.drawCircle(0, 0, 10);
		this.endFill();
		this.x = x;
		this.y = y;
		this.speed = speed;
		this.setNewRandomDirection();
	}

	set setFollwing(flag: boolean) {
		this.following = flag;
	}

	get isFollowing() {
		return this.following;
	}

	setY(y: number) {
		this.y = y;
	}
	setX(x: number) {
		this.x = x;
	}

	private setNewRandomDirection() {
		// Set a new random angle (in radians) for movement
		this.moveAngle = Math.random() * 2 * Math.PI;

		this.moveDuration = Math.floor(30 + Math.random() * 90);
		this.moveTimer = Math.random() * 100;
	}

	update(hero: Hero, canvasWidth: number, canvasHeight: number) {
		if (this.following && hero) {
			const dx = hero.x - this.x;
			const dy = hero.y - this.y;
			const dist = Math.hypot(dx, dy);
			if (dist > 1) {
				this.x += (dx / dist) * this.speed;
				this.y += (dy / dist) * this.speed;
			}
		} else {
			this.moveTimer++;
			if (this.moveTimer >= this.moveDuration) {
				this.setNewRandomDirection();
			}

			const newX = this.x + (Math.cos(this.moveAngle) * this.speed) / 10;
			const newY = this.y + (Math.sin(this.moveAngle) * this.speed) / 10;
			// Move in the current direction
			this.x = Math.max(0, Math.min(newX, canvasWidth));
			this.y = Math.max(0, Math.min(newY, canvasHeight));
		}
	}
}
