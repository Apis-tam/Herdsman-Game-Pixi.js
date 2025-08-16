import { IScoreObserver } from '@/interfaces/IScoreObserver';
import { Container, Text } from 'pixi.js';

export default class UIManager implements IScoreObserver {
	private scoreText: Text;

	constructor(stage: Container) {
		this.scoreText = new Text('Score: 0', { fill: 0xffffff, fontSize: 24 });
		this.scoreText.x = 10;
		this.scoreText.y = 10;
		stage.addChild(this.scoreText);
	}

	onScoreChange(newScore: number) {
		this.scoreText.text = `Score: ${newScore}`;
	}
}
