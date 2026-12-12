import { parse } from 'yaml';
import friendsRaw from '../data/friends.yaml?raw';

export interface Friend {
  name: string;
  url: string;
  desc: string;
  descFa?: string;
  avatar?: string;
}

export const friends = parse(friendsRaw) as Friend[];
