import {
	Directive,
	ElementRef,
	EventEmitter,
	Output,
	HostListener,
} from "@angular/core";

@Directive({
	selector: "[appClickOutside]",
	standalone: true,
})
export class ClickOutsideDirective {
	@Output() clickOutside = new EventEmitter<void>();

	constructor(private elementRef: ElementRef) {}

	@HostListener("document:click", ["$event.target"])
	onClick(targetElement: HTMLElement) {
		const isClickedInside =
			this.elementRef.nativeElement.contains(targetElement);
		if (!isClickedInside) {
			this.clickOutside.emit();
		}
	}
}
