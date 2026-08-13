import { Component, ElementRef, Input,  inject, Inject, OnInit, AfterViewChecked } from '@angular/core';
import { findClosestTargetFromElement, findClosestIdFromElement, findSiblingElementById, findChildElement, findSiblingElement, findTagAmongChildElements, doesChildElementWithInnerHTMLExist } from '../shared/utils';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectFullDisplayRecord } from '../primo-store.service';
import { selectViewId } from '../primo-store.service';
import { distinctUntilChanged, shareReplay, take, interval, filter } from 'rxjs';

@Component({
  selector: 'custom-remove-requests',
  standalone: true,
  imports: [],
  templateUrl: './remove-requests.component.html',
  styleUrl: './remove-requests.component.scss'
})
export class RemoveRequestsComponent implements OnInit, AfterViewChecked {

  @Input() private hostComponent!: any;
  record$: Observable<any> | undefined;
  element: HTMLElement | null = null;
  viewId: string = '';
  public store = inject(Store);

  readonly viewId$ = this.store.select(selectViewId).pipe(
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  constructor(
    private elementRef: ElementRef,
    @Inject('MODULE_PARAMETERS') public moduleParameters: any,
  ) { 
  }
  
  ngOnInit(): void {
    const enabled = this.moduleParameters.removeRequestsEnabled === "true";
    const viewsParam = this.moduleParameters.removeRequestsViews;
    const views = viewsParam?.replace(/^\[|\]$/g, "").split(",").map((s: string) => s.trim());

    if (!enabled) {
      return;
    }

    this.viewId$
      .pipe(take(1))
      .subscribe(code => {
        this.viewId = code ?? '';
      });

    if (views != undefined && !views.includes(this.viewId)) {
      console.log('No matching view found for ' + this.viewId + ' options are ' + views)
      return;
    }
  }

  ngAfterViewChecked(): void {
    const findingAidParam = this.moduleParameters.findingAidArray;
    const findingAid = findingAidParam?.replace(/^\[|\]$/g, "").split(",").map((s: string) => s.trim());
    const digitizedMaterialParam = this.moduleParameters.digitizedMaterialArray;
    const digitizedMaterial = digitizedMaterialParam?.replace(/^\[|\]$/g, "").split(",").map((s: string) => s.trim());

    this.element = findClosestTargetFromElement(this.elementRef.nativeElement, 'ng-star-inserted');
    this.record$ = this.store.select(selectFullDisplayRecord);
    this.record$.subscribe((record) => {
      if (record) {
        interval(1000).pipe(
        filter(() => !!(this.element != null && this.element.style.display != 'none')),
            take(1)
          ).subscribe(() => {
            const ndeRequestTitle = findClosestIdFromElement(this.elementRef.nativeElement.parentElement, 'nde.request.title');
            const pinkBoxExists = doesChildElementWithInnerHTMLExist(ndeRequestTitle, 'No available request options');

            if (pinkBoxExists) {
              if (this.disablePinkRequestsBoxOnConditions(this.hostComponent, findingAid, digitizedMaterial)) {
                (ndeRequestTitle as HTMLElement).style.display = 'none';
                if (this.element != null) {
                  this.element.style.display = 'none';
                }
              }
            }
          });
      }
    });
  }

  disablePinkRequestsBoxOnConditions = (hostComponent: any, findingAid: string[], digitizedMaterial: string[]): boolean => {
    const ndeRequestTitle = findClosestIdFromElement(this.elementRef.nativeElement.parentElement, 'nde.request.title');
    const nuiGetitServiceViewit = findSiblingElementById(ndeRequestTitle, 'nui.getit.service_viewit');
    const cardContainer = findChildElement(nuiGetitServiceViewit, 'view-it-title');

    const ndeGetitLocations = findSiblingElementById(ndeRequestTitle, 'nde.getit.locations');
    const panelContentWrapper = findChildElement(ndeGetitLocations, 'mat-expansion-panel-content-wrapper');
    const itemInPlace = doesChildElementWithInnerHTMLExist(panelContentWrapper, 'Item in place')
    
    const getitLocationCard = findChildElement(panelContentWrapper, 'getit-location-card');
    const ndeLocationItemsContainer = findTagAmongChildElements(getitLocationCard, 'nde-location-items-container');
    const ndeLocationItem = findTagAmongChildElements(ndeLocationItemsContainer, 'nde-location-item');

    const requestExists = doesChildElementWithInnerHTMLExist(ndeLocationItem, 'Request');
    const mayBeLoanableExists = doesChildElementWithInnerHTMLExist(ndeLocationItem, 'May be loanable');
    const requestForReadingRoomExists = doesChildElementWithInnerHTMLExist(ndeLocationItem, 'Request for Reading Room Use');
    const digitizationRequestExists = doesChildElementWithInnerHTMLExist(ndeLocationItem, 'Digitization Request');
    const digitizationRqstExists = doesChildElementWithInnerHTMLExist(ndeLocationItem, 'Digitization Rqst');

    const mayBeLoanable = (mayBeLoanableExists && requestForReadingRoomExists);
    const isFullTextAvailable:boolean = cardContainer != null && cardContainer?.innerHTML.includes("Full text availability");
    const digitzationRequestAvailable:boolean = (digitizationRequestExists === true || digitizationRqstExists === true || requestExists === true);
    const isItemInPlace:boolean = (itemInPlace === true && digitzationRequestAvailable === false);
    const isFindingAidButtonLink:boolean = this.findingAidAndDigitizedMaterialButtonsLinkPresent(hostComponent, findingAid, digitizedMaterial);

    if (isFullTextAvailable || isFindingAidButtonLink || (!mayBeLoanable && !isItemInPlace) && digitzationRequestAvailable) {
      return true;
    }

    return false;
  }  

  findingAidAndDigitizedMaterialButtonsLinkPresent = (hostComponent: any, findingAidArray: string[], digitizedMaterialArray: string[]): boolean => {
    const links = hostComponent?.docDelivery?.link || [];
    
    for (const link of links) {
      const label = link.displayLabel || '';
      const url = link.linkURL || '';

      if (findingAidArray.some(item => label.includes(item)) || digitizedMaterialArray.some(item => label.includes(item))) {
        return true;
      }
    }
    
    return false;
  }
}