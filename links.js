/* Declarative document relationships. Source labels map to destination labels. */
window.FORM_LINKS=[
 {from:'pr',to:'po',type:'pr_to_po',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','PR No.':'PR Reference'},lines:{'Stock/Property No.':'Stock/Property No.','Unit':'Unit','Item Description':'Item Description','Quantity':'Quantity','Unit Cost':'Unit Cost'}},
 {from:'po',to:'dv',type:'po_to_dv',header:{'Supplier':'Payee','TIN':'TIN/Employee No.','Address':'Address','ORS/BURS No.':'ORS/BURS No.','Fund Cluster':'Fund Cluster'},computed:{section:2,fields:{'Particulars':{template:'Payment of PO No. {P.O. No.}'},'Amount':{sum:{section:1,field:'Amount'}}}}},
 {from:'po',to:'sc',type:'po_to_stock',action:'receive_delivery'},
 {from:'po',to:'slc',type:'po_to_stock',action:'receive_delivery'},
 {from:'sc',to:'slc',type:'stock_to_slc',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','Item':'Item','Stock No.':'Item Code','Description':'Description','Unit of Measurement':'Unit of Measurement','Re-order Point':'Re-order Point'},action:'movement_copy'},
 {from:'slc',to:'sc',type:'stock_to_slc',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','Item':'Item','Item Code':'Stock No.','Description':'Description','Unit of Measurement':'Unit of Measurement','Re-order Point':'Re-order Point'},action:'movement_copy'},
 {from:'sc',to:'pr',type:'card_to_pr',action:'reorder'},
 {from:'slc',to:'pr',type:'card_to_pr',action:'reorder'}
];
