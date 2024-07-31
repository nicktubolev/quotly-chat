import { Component, Input, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { debounceTime, Subject } from "rxjs";
import { SearchService } from "../../services/search.service";

@Component({
	selector: "app-search",
	standalone: true,
	imports: [FormsModule],
	templateUrl: "./search.component.html",
	styleUrl: "./search.component.css",
})
export class ChatSearchComponent implements OnInit {
	readonly searchKeywordFilter = "";

	@Input({ required: true }) searchTermName!: string;

	private searchSubject = new Subject<string>();

	constructor(private searchService: SearchService) {}

	ngOnInit(): void {
		this.searchSubject.pipe(debounceTime(300)).subscribe(searchValue => {
			const subject = this.searchService.getSearchTermSubject(
				this.searchTermName,
			);
			if (subject) subject.next(searchValue);
		});
	}

	applySearch() {
		this.searchSubject.next(this.searchKeywordFilter);
	}
}
