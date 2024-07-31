import { Injectable } from "@angular/core";
import { BehaviorSubject, switchMap } from "rxjs";
import { ChatService } from "./chat.service";

@Injectable({
	providedIn: "root",
})
export class SearchService {
	chatSearch = new BehaviorSubject<string>("");

	constructor(private chatService: ChatService) {
		this.chatSearch
			.pipe(switchMap(term => this.chatService.getAll(term)))
			.subscribe();
	}

	getSearchTermSubject(searchTermName: string) {
		if (searchTermName in this) {
			return this[searchTermName as keyof this] as BehaviorSubject<string>;
		}

		return undefined;
	}
}
