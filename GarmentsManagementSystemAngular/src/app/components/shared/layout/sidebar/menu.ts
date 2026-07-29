export interface MenuItem {

   title:string;

    icon:string;

    route?:string;

    expanded?:boolean;

    children?:MenuItem[];

    module?:string;

}

export const MENU: MenuItem[] = [



  {
    title:'User Directory',

    icon:'bi bi-people',

    route:'/users',

    module:'USER'
},

  // ===========================
  // Merchandising
  // ===========================

  {
title:'Merchandising',

icon:'bi bi-briefcase-fill',

module:'MERCHANDISING',

    children: [
{
  title: 'Dashboard',
  icon: 'bi bi-speedometer2',
  route: '/dashboard',
  module: 'MERCHANDISING'
},

      {
        title: 'Add Buyer',
        icon: 'bi bi-person-plus',
        route: '/buyers/add',
          module: 'MERCHANDISING'
      },

      {
        title: 'View Buyer',
        icon: 'bi bi-people',
        route: '/buyers',
          module: 'MERCHANDISING'
      },

      {
        title: 'Add UOM',
        icon: 'bi bi-plus-square',
        route: '/uoms/add',
          module: 'MERCHANDISING'
      },

      {
        title: 'View UOM',
        icon: 'bi bi-list-ul',
        route: '/uoms',
          module: 'MERCHANDISING'
      },

     {
    title: 'Add Style',
    icon: 'bi bi-palette',
    route: '/styles/add',
      module: 'MERCHANDISING'
},

{
    title: 'Style List',
    icon: 'bi bi-list-ul',
    route: '/styles',
      module: 'MERCHANDISING'
},

{
    title: 'BOM Style List',
    icon: 'bi bi-diagram-3',
    route: '/bom',
      module: 'MERCHANDISING'
},

      {
        title: 'Create Order',
        icon: 'bi bi-cart-plus',
        route: '/orders/add',
          module: 'MERCHANDISING'
      },

      {
        title: 'Order List',
        icon: 'bi bi-list-check',
        route: '/orders',
          module: 'MERCHANDISING'
      },

      
      {
        title: 'Raw Material Check',
        icon: 'bi bi-search',
        route: '/raw-material-check/add',
          module: 'MERCHANDISING'
      },

      {
        title: 'Raw Material Details',
        icon: 'bi bi-box-seam',
        route: '/raw-material-check',
          module: 'MERCHANDISING'
      },

       {
        title: 'Fabric Record Check',
        icon: 'bi bi-box-seam',
        route: '/fabric-record-check/add',
          module: 'MERCHANDISING'
      },

       {
        title: 'View Fabric Record',
        icon: 'bi bi-box-seam',
        route: '/fabric-record-check',
          module: 'MERCHANDISING'
      }



    ]

  },

  // ===========================
  // Procurement
  // ===========================

  {

    title: 'Procurement',

    icon: 'bi bi-truck',

   module:'PROCUREMENT',

    children: [

     {
  title: 'Dashboard',
  icon: 'bi bi-speedometer2',
  route: '/dashboard',
  module: 'PROCUREMENT'
},

      {
        title: 'Add Vendor',
        icon: 'bi bi-person-plus',
        route: '/vendors/add',
        module:'PROCUREMENT'
      },

      {
        title: 'View Vendor',
        icon: 'bi bi-people',
        route: '/vendors',
        module:'PROCUREMENT'
      },

       {
      title: 'Pending Requisition',
      icon: 'bi bi-hourglass-split',
      route: '/pending-store-requisition',
      module:'PROCUREMENT'
    },

  

     
      { title: 'Create Purchase Orders', 
        icon: 'bi bi-file-earmark-plus',
         route: '/purchase-orders/add',
         module:'PROCUREMENT'
        },

         
      { title: 'View PO List',
         icon: 'bi bi-card-list',
          route: '/purchase-orders',
          module:'PROCUREMENT'
        
        }

    ]

  },

  // ===========================
  // Inventory
  // ===========================

  {

    title: 'Inventory',

    icon: 'bi bi-boxes',

   module:'INVENTORY',

   

    children: [

     {
  title: 'Dashboard',
  icon: 'bi bi-speedometer2',
  route: '/dashboard',
  module: 'INVENTORY'
},

      {
        title: 'Add Item',
        icon: 'bi bi-plus-circle',
        route: '/items/add',
        module:'INVENTORY'
      },

      {
        title: 'View Item',
        icon: 'bi bi-list',
        route: '/items',
        module:'INVENTORY'
      },

       {
      title: 'Create Store Requisition',
      icon: 'bi bi-file-earmark-plus',
      route: '/store-requisitions/add',
      module:'INVENTORY'
    },

    {
      title: 'View Store Requisition',
      icon: 'bi bi-file-earmark-text',
      route: '/store-requisitions',
      module:'INVENTORY'
    },

      
      {
        title: 'Create GRN',
        icon: 'bi bi-box-arrow-in-down',
        route: '/inventory/grn/create',
        module:'INVENTORY'
  },

  {
        title: 'View GRNs',
        icon: 'bi bi-journal-text',
        route: '/inventory/grn',
        module:'INVENTORY'
},

{
  title: 'Current Stock Report',
  icon: 'bi bi-box-seam',
  route: '/stocks',
  module:'INVENTORY'
},

{
  title: 'Create Material Issue',
  icon: 'bi bi-box-arrow-up',
  route: '/material-issue/create',
  module:'INVENTORY'
},

{
  title: 'View Material Issues',
  icon: 'bi bi-journal-check',
  route: '/material-issue',
  module:'INVENTORY'
}



    ]

  },

  // ===========================
  // Production Planning
  // ===========================

  {

    title: 'Production Planning & Control',

    icon: 'bi bi-gear-wide-connected',

    // module:'PRODUCTION',

    children: [
{
  title: 'Dashboard',
  icon: 'bi bi-speedometer2',
  route: '/dashboard',
  module: 'PRODUCTION'
},

      {
      title: 'Add Production Line',
      icon: 'bi bi-plus-circle',
      route: '/production-lines/add',
       module: 'PRODUCTION'
      },

     {
      title: 'View Production Lines',
       icon: 'bi bi-list-ul',
       route: '/production-lines',
        module: 'PRODUCTION'
      },

     {
  title: 'Add Machine',
  icon: 'bi bi-plus-circle',
  route: '/machines/add',
   module: 'PRODUCTION'

},

{
  title: 'View Machines',
  icon: 'bi bi-list-ul',
  route: '/machines',
   module: 'PRODUCTION'
},

      // Nested Menu
      {
        title: 'Cutting',
        icon: 'bi bi-scissors',
       module:'CUTTING',
      

       
        children: [{
      title: 'Add Cutting Plan',
      icon: 'bi bi-plus-circle',
      route: '/cutting-plan/add',
        module: 'CUTTING'
    },

    {
      title: 'View Cutting Plan',
      icon: 'bi bi-list-ul',
      route: '/cutting-plan',
        module: 'CUTTING'
    },

    {
      title: 'Add Day Wise Cutting Production',
      icon: 'bi bi-calendar-plus',
      route: '/cutting-production/add',
        module: 'CUTTING'
    },

    {
      title: 'View Day Wise Cutting Production',
      icon: 'bi bi-calendar-check',
      route: '/cutting-production',
        module: 'CUTTING'
    }
]
      },

      {
        title: 'Sewing',
        icon: 'bi bi-tools',
       module:'SEWING',
        children: [
             {
      title: 'Add Sewing Plan',
      icon: 'bi bi-plus-circle',
      route: '/sewing-plan/add',
       module: 'SEWING'
    },

    {
      title: 'View Sewing Plan',
      icon: 'bi bi-list-ul',
      route: '/sewing-plan',
       module: 'SEWING'
    },

    {
      title: 'Add Day Wise Sewing Production',
      icon: 'bi bi-calendar-plus',
      route: '/sewing-production/add',
       module: 'SEWING'
    },

    {
      title: 'View Day Wise Sewing Production',
      icon: 'bi bi-calendar-check',
      route: '/sewing-production',
       module: 'SEWING'
    }
        ]
      },

      {
        title: 'Finishing',
        icon: 'bi bi-check2-square',
       module:'FINISHING',
        children: [
            {
      title: 'Add Finishing Plan',
      icon: 'bi bi-plus-circle',
      route: '/finishing-plan/add',
       module: 'FINISHING'
    },

    {
      title: 'View Finishing Plan',
      icon: 'bi bi-list-ul',
      route: '/finishing-plan',
       module: 'FINISHING'
    },

   {
  title: 'Add Day Wise Finishing Production',
  icon: 'bi bi-calendar-plus',
  route: '/day-wise-finishing-production/add',
   module: 'FINISHING'
},

{
  title: 'View Day Wise Finishing Production',
  icon: 'bi bi-calendar-check',
  route: '/day-wise-finishing-production',
   module: 'FINISHING'
},
        ]
      },

      {
        title: 'Packing',
        icon: 'bi bi-box',
       module:'PACKING',
        children: [

            {
      title: 'Add Packing Plan',
      icon: 'bi bi-plus-circle',
      route: '/packing-plans/add',
        module: 'PACKING'
    },

    {
      title: 'View Packing Plan',
      icon: 'bi bi-list-ul',
      route: '/packing-plans',
        module: 'PACKING'
    },

    {
      title: 'Add Day Wise Packing Production',
      icon: 'bi bi-calendar-plus',
      route: '/day-wise-packing-productions/add',
        module: 'PACKING'
    },

    {
      title: 'View Day Wise Packing Production',
      icon: 'bi bi-calendar-check',
      route: '/day-wise-packing-productions',
        module: 'PACKING'
    },

    {
  title: 'Create Shipment',
  icon: 'bi bi-truck',
  route: '/shipments/add',
  module: 'PACKING'
},

{
  title: 'View Shipment',
  icon: 'bi bi-truck-flatbed',
  route: '/shipments',
  module: 'PACKING'
}
        ]
      }

    ]

  },

  {
  title: 'Reports',

  icon: 'bi bi-bar-chart',

  module: 'REPORT',

  children: [

    {
      title: 'Dashboard',

      icon: 'bi bi-speedometer2',

      route: '/reports',

      module: 'REPORT'
    }

  ]

},


  

]