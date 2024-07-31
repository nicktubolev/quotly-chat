import { IMessage } from "./message.model";

export interface IChat {
	_id: string;
	createdAt: Date;
	messages: IMessage[];
	firstName: string;
	lastName: string;
	avatar: string;
}

export type CreateChat = Pick<IChat, "firstName" | "lastName">;
