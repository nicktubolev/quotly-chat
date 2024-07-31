import { Component, EventEmitter, Input, Output } from "@angular/core";

@Component({
	selector: "app-dialog",
	standalone: true,
	imports: [],
	templateUrl: "./dialog.component.html",
	styleUrl: "./dialog.component.css",
})
export class DialogComponent {
	@Input() title = "";
	@Output() confirm = new EventEmitter<any>();
	@Output() cancel = new EventEmitter<void>();

	data: any = {};

	onConfirm() {
		this.confirm.emit(this.data);
	}

	onCancel() {
		this.cancel.emit();
		this.closeDialog();
	}

	closeDialog() {
		const dialog = document.getElementById("dialog");
		if (dialog) {
			dialog.style.display = "none";
		}
	}

	openDialog() {
		const dialog = document.getElementById("dialog");
		if (dialog) {
			dialog.style.display = "block";
		}
	}
}
