import { IScoreObserver } from '@/interfaces/IScoreObserver';
import { Application, Text, Graphics } from 'pixi.js';
import Animal from './Animal';
import AnimalSpawner from './AnimalSpawner';
import Hero from './Hero';
import UIManager from './UIManager';
import { Yard } from './Yard';

export class Game {
	readonly app: Application;
	readonly hero: Hero;
	readonly yard: Yard;
	private animals: Animal[] = [];
	private score: number = 0;
	readonly scoreObservers: IScoreObserver[] = [];
	private maxGroupSize: number = 5;

	private restartButton: Graphics | undefined;
	private gameOver: boolean = false;

	constructor(
		private gameWidth: number,
		private gameHeight: number,
		private heroSpeed: number,
		private animalSpeed: number,
		private container: HTMLDivElement
	) {
		this.app = new Application();
		this.yard = new Yard(this.gameWidth - 100, this.gameHeight - 100, 80);
		this.hero = new Hero(100, 100, this.heroSpeed, this.maxGroupSize);
	}

	async init() {
		await this.app.init({ width: this.gameWidth, height: this.gameHeight, backgroundColor: 0x228b22 });

		this.container.appendChild(this.app.canvas);
		this.app.stage.addChild(this.yard);
		this.app.stage.addChild(this.hero);

		this.startGame();

		const ui = new UIManager(this.app.stage);
		this.scoreObservers.push(ui);

		this.app.canvas.addEventListener('click', (e) => {
			const rect = (e.target as HTMLCanvasElement).getBoundingClientRect();
			this.hero.setTargetX = e.clientX - rect.left;
			this.hero.setTargetY = e.clientY - rect.top;
		});

		this.app.ticker.add(() => this.update());
	}

	startGame() {
		this.gameOver = false;
		this.score = 0;
		this.notifyScore();

		if (this.restartButton) {
			this.app.stage.removeChild(this.restartButton);
		}

		for (let i = 0; i < this.randomNumber(); i++) {
			this.animals.push(new Animal(1, 1, this.animalSpeed));
		}
		const spawner = new AnimalSpawner(this.app.stage, this.animals);
		spawner.spawnAnimals(this.gameWidth, this.gameHeight);
	}

	update() {
		if (this.gameOver) return;
		this.hero.update();

		for (const animal of this.animals) {
			if (!animal.isFollowing) {
				const dist = Math.hypot(this.hero.x - animal.x, this.hero.y - animal.y);
				if (dist < 30) {
					this.hero.tryCollect(animal);
				}
			}

			animal.update(this.hero, this.gameWidth, this.gameHeight);

			// condition if animal come to yard
			if (animal.isFollowing && this.inYard(animal)) {
				this.score++;
				this.notifyScore();
				this.app.stage.removeChild(animal);
				this.animals = this.animals.filter((a) => a !== animal);
				this.hero.setGroup = this.hero.getGroup.filter((a) => a !== animal);
			}
		}
		this.gameOver = !this.animals.length;
		if (this.gameOver) this.startGameTrigger();
	}

	inYard(animal: Animal) {
		return animal.x > this.yard.x && animal.x < this.yard.x + 80 && animal.y > this.yard.y && animal.y < this.yard.y + 80;
	}

	notifyScore() {
		for (const obs of this.scoreObservers) {
			obs.onScoreChange(this.score);
		}
	}

	randomNumber() {
		return Math.floor(Math.random() * 12);
	}

	startGameTrigger() {
		if (this.restartButton) {
			this.restartButton.removeAllListeners();
		}
		const button = new Graphics();
		button.beginFill(0xff0000);
		button.drawRect(400 - 50, 300 - 25, 100, 50);
		button.endFill();
		button.interactive = true;
		const text = new Text('Start', {
			fontFamily: 'Arial',
			fontSize: 24,
			fill: 0xffffff,
			align: 'center',
		});
		text.x = 400 - 30;
		text.y = 300 - 12;
		button.addChild(text);
		this.app.stage.addChild(button);
		button.on('pointerdown', () => this.startGame());
		this.restartButton = button;
	}
}
