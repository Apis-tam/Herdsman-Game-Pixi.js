import { Container } from 'pixi.js';
import Animal from './Animal';

export default class AnimalSpawner {
	constructor(private stage: Container, private animals: Animal[]) {}

	spawnAnimals(gameWidth: number = 0, gameHeight: number = 0) {
		this.animals.forEach((animal) => {
			const x = Math.random() * (gameWidth - 20) + 10;
			const y = Math.random() * (gameHeight - 20) + 10;
			animal.setX(x);
			animal.setY(y);
			this.stage.addChild(animal);
		});
	}
}
