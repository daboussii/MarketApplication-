import { HighlightInputDirective } from './highlight-input.directive';
import { ElementRef, Renderer2 } from '@angular/core';

describe('HighlightInputDirective', () => {
  let directive: HighlightInputDirective;
  let mockElementRef: ElementRef;
  let mockRenderer: Renderer2;

  beforeEach(() => {
    // Simuler ElementRef
    mockElementRef = { nativeElement: document.createElement('div') } as ElementRef;
    
    // Simuler Renderer2
    mockRenderer = jasmine.createSpyObj('Renderer2', ['setStyle']);
    
    // Créer une instance de la directive avec les dépendances simulées
    directive = new HighlightInputDirective(mockElementRef, mockRenderer);
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should change background color on focus', () => {
    directive.onFocus();
    
    // Vérifier si la méthode setStyle a été appelée avec le bon paramètre
    expect(mockRenderer.setStyle).toHaveBeenCalledWith(mockElementRef.nativeElement, 'background-color', 'lightblue');
  });

  it('should change background color on blur when valid', () => {
  
    directive.onBlur();
    
    // Vérifier si la couleur devient lightgreen lorsque la validation est correcte
    expect(mockRenderer.setStyle).toHaveBeenCalledWith(mockElementRef.nativeElement, 'background-color', 'lightgreen');
  });

  it('should change background color on blur when invalid', () => {
  
    directive.onBlur();
    
    // Vérifier si la couleur devient lightcoral lorsque la validation échoue
    expect(mockRenderer.setStyle).toHaveBeenCalledWith(mockElementRef.nativeElement, 'background-color', 'lightcoral');
  });
});
