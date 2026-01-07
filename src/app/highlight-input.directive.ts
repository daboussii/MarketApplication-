import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlightInput]' // Le sélecteur pour utiliser la directive
})
export class HighlightInputDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  // Ajout de la logique pour la gestion du focus et du blur
  @HostListener('blur') onBlur() {
    const input = this.el.nativeElement;

    // Ajouter des styles selon la validité de l'input
    if (input.classList.contains('ng-valid')) {
      this.renderer.setStyle(input, 'border', '2px solid #07b26e'); // Bordure verte
    } else if (input.classList.contains('ng-invalid') && input.classList.contains('ng-touched')) {
      this.renderer.setStyle(input, 'border', '2px solid #ff0000'); // Bordure rouge
    }
  }

  @HostListener('focus') onFocus() {
    this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #ccc'); // Réinitialise la bordure
  }

  
}