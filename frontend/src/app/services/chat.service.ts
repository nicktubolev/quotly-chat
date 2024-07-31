import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Subject, switchMap, tap } from "rxjs";
import { environment } from "../environments/environment.development";
import { CreateChat, IChat } from "../models/chat.model";
import { CreateMessage } from "../models/message.model";
import { IQuote } from "../models/quote.model";

@Injectable({
	providedIn: "root",
})
export class ChatService {
	API_URL = environment.apiUrl;
	QUOTABLE_API_URL = "https://api.quotable.io/random";
	BASE = "chats";

	chats$ = new Subject<IChat[]>();
	chatsById$ = new Subject<IChat>();

	constructor(private http: HttpClient) {}

	getAll(searchTerm?: string) {
		let params = new HttpParams();
		if (searchTerm) {
			params = params.set("searchTerm", searchTerm);
		}

		return this.http
			.get<IChat[]>(`${this.API_URL}/${this.BASE}`, { params })
			.pipe(tap(chats => this.chats$.next(chats)));
	}

	getById(id: string) {
		return this.http
			.get<IChat>(`${this.API_URL}/${this.BASE}/${id}`)
			.pipe(tap(chat => this.chatsById$.next(chat)));
	}

	create(chat: CreateChat) {
		return this.http
			.post<IChat>(`${this.API_URL}/${this.BASE}`, chat)
			.pipe(switchMap(chat => this.getAll().pipe(map(() => chat))));
	}

	update(chatId: string, chat: CreateChat) {
		return this.http
			.put<IChat>(`${this.API_URL}/${this.BASE}/${chatId}`, chat)
			.pipe(switchMap(chat => this.getAll().pipe(map(() => chat))));
	}

	addMessage(chatId: string, message: CreateMessage) {
		return this.http
			.patch<IChat>(
				`${this.API_URL}/${this.BASE}/${chatId}/add-message`,
				message,
			)
			.pipe(switchMap(chat => this.getById(chatId).pipe(map(() => chat))));
	}

	private getQuote() {
		return this.http.get<IQuote>(`${this.QUOTABLE_API_URL}`);
	}

	addQuotableMessage(chatId: string) {
		return this.getQuote().pipe(
			switchMap(quote => {
				const quotableMessage = `"${quote.content}" - ${quote.author}`;
				return this.addMessage(chatId, {
					text: quotableMessage,
					isMy: false,
				}).pipe(map(() => quotableMessage));
			}),
		);
	}

	remove(chatId: string) {
		return this.http
			.delete<IChat>(`${this.API_URL}/${this.BASE}/${chatId}`)
			.pipe(switchMap(chat => this.getAll().pipe(map(() => chat))));
	}
}
