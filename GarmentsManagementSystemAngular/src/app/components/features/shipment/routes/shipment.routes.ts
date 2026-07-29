import { Routes } from "@angular/router";
import { ShipmentList } from "../pages/shipment-list/shipment-list";
import { ShipmentForm } from "../pages/shipment-form/shipment-form";
import { ShipmentDetails } from "../pages/shipment-details/shipment-details";

export const SHIPMENT_ROUTES: Routes = [

  {
    path: '',
    component: ShipmentList
  },

  {
    path: 'add',
    component: ShipmentForm
  },

  {
    path: 'edit/:id',
    component: ShipmentForm
  },

  {
    path: 'details/:id',
    component: ShipmentDetails
  }

];