import { AsyncPipe, DatePipe, NgFor, NgIf } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import { ChatService } from "../../services/chat.service";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { ClickOutsideDirective } from "../../directives/click-outside.directive";
import { DialogComponent } from "../dialog/dialog.component";
import { ChatSearchComponent } from "../chat-search/search.component";

@Component({
	selector: "app-sidebar",
	standalone: true,
	imports: [
		NgIf,
		NgFor,
		AsyncPipe,
		DatePipe,
		FormsModule,
		ClickOutsideDirective,
		DialogComponent,
		ChatSearchComponent,
	],
	templateUrl: "./sidebar.component.html",
	styleUrl: "./sidebar.component.css",
})
export class SidebarComponent implements OnInit {
	searchInput = "";
	selectedChatId: string | null = null;
	createChatInput = { firstName: "", lastName: "" };

	@ViewChild("newChatDialog") newChatDialog!: DialogComponent;

	constructor(
		public chatService: ChatService,
		private router: Router,
	) {}

	ngOnInit(): void {
		this.chatService.getAll().subscribe();
	}

	openChat(id: string) {
		this.router.navigate([id]);
	}

	toggleOptions(chatId: string, event: Event): void {
		event.stopPropagation();
		this.selectedChatId = this.selectedChatId === chatId ? null : chatId;
	}

	removeChat(chatId: string): void {
		this.selectedChatId = null;
		this.chatService.remove(chatId).subscribe();
	}

	openChatDialogToUpdate(chatId: string): void {
		this.selectedChatId = null;
		this.newChatDialog.data = { chatId };
		this.chatService.getById(chatId).subscribe(chat => {
			this.createChatInput.firstName = chat.firstName;
			this.createChatInput.lastName = chat.lastName;
			this.openNewChatDialog();
		});
	}

	onClickOutside(): void {
		this.selectedChatId = null;
	}

	openNewChatDialog(): void {
		this.newChatDialog.openDialog();
	}

	createChat() {
		this.newChatDialog.openDialog();
		this.createChatInput = { firstName: "", lastName: "" };
	}

	updateChat(): void {
		if (
			!this.createChatInput.firstName.trim() &&
			!this.createChatInput.lastName.trim()
		)
			return;

		if (!this.newChatDialog.data.chatId) {
			this.chatService.create(this.createChatInput).subscribe(() => {
				this.newChatDialog.closeDialog();
			});
		} else {
			this.chatService
				.update(this.newChatDialog.data.chatId, this.createChatInput)
				.subscribe(() => {
					this.newChatDialog.closeDialog();
				})
				.add(() => (this.newChatDialog.data.chatId = undefined));
		}
	}
}
