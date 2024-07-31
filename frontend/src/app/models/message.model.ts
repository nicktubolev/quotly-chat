export interface IMessage {
	_id: string;
	createdAt: Date;
	text: string;
	isMy: boolean;
}

export type CreateMessage = Omit<IMessage, "createdAt" | "_id" | "isMy"> &
	Partial<Pick<IMessage, "isMy">>;
