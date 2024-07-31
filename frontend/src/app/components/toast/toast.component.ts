import { NgClass } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
	selector: "app-toast",
	imports: [NgClass],
	standalone: true,
	template: `
		<div class="toast" [ngClass]="{ show: isVisible }">
			{{ message }}
		</div>
	`,
	styles: [
		`
			.toast {
				visibility: hidden;
				min-width: 250px;
				background-color: var(--dark-blue);
				color: #fff;
				text-align: center;
				border-radius: 2px;
				position: fixed;
				z-index: 1;
				right: 20px; /* Adjust this value if needed */
				bottom: 30px; /* Adjust this value if needed */
				font-size: 17px;
				padding: 20px;
				max-width: 600px;
				white-space: nowrap; /* Use white-space instead of text-wrap */
				overflow: hidden;
				text-overflow: ellipsis;
			}
			.toast.show {
				visibility: visible;
				-webkit-animation:
					slidein 0.5s,
					slideout 0.5s 2.5s;
				animation:
					slidein 0.5s,
					slideout 0.5s 2.5s;
			}
			@-webkit-keyframes slidein {
				from {
					right: -300px;
					opacity: 0;
				}
				to {
					right: 20px;
					opacity: 1;
				}
			}
			@keyframes slidein {
				from {
					right: -300px;
					opacity: 0;
				}
				to {
					right: 20px;
					opacity: 1;
				}
			}
			@-webkit-keyframes slideout {
				from {
					right: 20px;
					opacity: 1;
				}
				to {
					right: -300px;
					opacity: 0;
				}
			}
			@keyframes slideout {
				from {
					right: 20px;
					opacity: 1;
				}
				to {
					right: -300px;
					opacity: 0;
				}
			}
		`,
	],
})
export class ToastComponent {
	@Input() message = "";
	isVisible = false;

	constructor() {}

	show(): void {
		this.isVisible = true;
		setTimeout(() => {
			this.isVisible = false;
		}, 3000);
	}
}
