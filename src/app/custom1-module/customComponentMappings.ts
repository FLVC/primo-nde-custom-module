import { FindingAidComponent } from "../finding-aid/finding-aid.component";
import { DigitizationLinksComponent } from "../digitization-links/digitization-links.component";
import { FlvcBannerComponent } from "../flvc-banner/flvc-banner.component";
import { HathiAvailabilityComponent } from "../hathi-availability/hathi-availability.component";
import { HathiRequestComponent } from "../hathi-request/hathi-request.component";
import { HideAvailabilityComponent } from "../hide-availability/hide-availability.component";
import { LibChatComponent } from "../lib-chat/lib-chat.component";
import { NicheAcademyComponent } from "../niche-academy/niche-academy.component";
import { RemoveEquipmentComponent } from "../remove-equipment/remove-equipment.component";
import { UborrowRequestComponent } from "../uborrow-request/uborrow-request.component";
import { UborrowVolumeComponent } from "../uborrow-volume/uborrow-volume.component";
import { WidgetLoaderComponent } from "../widget-loader/widget-loader.component";
import { WorldCatFacetComponent } from "../world-cat-facet/world-cat-facet.component";
import { HathiLinksComponent } from "../hathi-links/hathi-links.component";
import { GoogleAnalyticsComponent } from "../google-analytics/google-analytics.component";
import { RemoveRequestsComponent } from "../remove-requests/remove-requests.component";

// Define the map
export const selectorComponentMap = new Map<string, any>([

['nde-header-top', FlvcBannerComponent],
['nde-record-actions-bottom', HathiRequestComponent],
['nde-filters-value-after', RemoveEquipmentComponent],
['nde-base-request-form-after', UborrowRequestComponent],
['nde-base-request-form-bottom', UborrowVolumeComponent],
['nde-record-availability-top', HathiAvailabilityComponent],
['nde-search-filters-side-nav-bottom', WorldCatFacetComponent],
['nde-footer-after', LibChatComponent],
['nde-header-after', NicheAcademyComponent],
['nde-physical-availability-line-bottom', DigitizationLinksComponent],
['nde-location-bottom', HideAvailabilityComponent],
['nde-footer-bottom', WidgetLoaderComponent],
['nde-record-availability-bottom', FindingAidComponent],
['nde-view-it-section-after', HathiLinksComponent],
['nde-header-bottom', GoogleAnalyticsComponent],
['nde-requests-before', RemoveRequestsComponent]
]);
