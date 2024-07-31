import { Routes } from "@angular/router";
import { ChatComponent } from "./components/chat/chat.component";
import { SelectChatComponent } from "./components/select-chat/select-chat.component";

export const routes: Routes = [
	{
		path: "",
		component: SelectChatComponent,
	},
	{
		path: ":chatId",
		component: ChatComponent,
	},
];
