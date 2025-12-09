export interface DragonBallCharacter {
  id: number | string;
  name: string;
  aliases?: string[];
  image?: string;
  description?: string;
  [key: string]: any;
}
