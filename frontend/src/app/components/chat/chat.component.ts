import {
	AfterViewChecked,
	Component,
	ElementRef,
	HostListener,
	OnInit,
	ViewChild,
} from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { ChatService } from "../../services/chat.service";
import { AsyncPipe, DatePipe, NgClass, NgFor, NgIf } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ToastComponent } from "../toast/toast.component";
import { DialogComponent } from "../dialog/dialog.component";

@Component({
	selector: "app-chat",
	standalone: true,
	imports: [
		NgIf,
		AsyncPipe,
		NgClass,
		NgFor,
		DatePipe,
		FormsModule,
		ToastComponent,
		DialogComponent,
	],
	templateUrl: "./chat.component.html",
	styleUrl: "./chat.component.css",
})
export class ChatComponent implements OnInit, AfterViewChecked {
	messageInput = "";

	screenWidth = window.innerWidth;

	@ViewChild("chatMessages") private chatMessagesContainer!: ElementRef;
	@ViewChild(ToastComponent) private toastComponent!: ToastComponent;

	constructor(
		public chatService: ChatService,
		private route: ActivatedRoute,
		public router: Router,
	) {}

	ngOnInit(): void {
		this.route.paramMap.subscribe(params => {
			const id = params.get("chatId");
			this.chatService
				.getById(id!)
				.subscribe({ error: () => this.router.navigate([""]) });
		});
	}

	ngAfterViewChecked(): void {
		this.scrollToBottom();
	}

	@HostListener("window:resize", ["$event"])
	onResize() {
		this.screenWidth = window.innerWidth;
	}

	sendMessage(chatId: string): void {
		if (this.messageInput.trim()) {
			this.chatService
				.addMessage(chatId, { text: this.messageInput })
				.subscribe(chat => {
					this.messageInput = "";
					this.chatService.chatsById$.next(chat);
				})
				.add(() => {
					setTimeout(() => {
						this.chatService
							.addQuotableMessage(chatId)
							.subscribe(quotableMessage => {
								setTimeout(() => {
									this.showNewMessageNotification(quotableMessage);
								}, 1000);
							});
					}, 3000);
				});
		}
	}

	private scrollToBottom(): void {
		if (this.chatMessagesContainer) {
			this.chatMessagesContainer.nativeElement.scrollTop =
				this.chatMessagesContainer.nativeElement.scrollHeight;
		}
	}

	private showNewMessageNotification(message: string): void {
		this.toastComponent.message = message;
		this.toastComponent.show();
	}
}
