/* Source labels map to destination labels for the active Procurement and Liquidation flows. */
window.FORM_LINKS=[
 {from:'pr',to:'po',type:'pr_to_po',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','PR No.':'PR Reference'},lines:{'Stock/Property No.':'Stock/Property No.','Unit':'Unit','Item Description':'Item Description','Quantity':'Quantity','Unit Cost':'Unit Cost'}},
 {from:'po',to:'dv',type:'po_to_dv',header:{'Supplier':'Payee','TIN':'TIN/Employee No.','Address':'Address','ORS/BURS No.':'ORS/BURS No.','Fund Cluster':'Fund Cluster'},computed:{section:2,fields:{'Particulars':{template:'Payment of PO No. {P.O. No.}'},'Amount':{sum:{section:1,field:'Amount'}}}}},
 {from:'delivery',to:'dv',type:'delivery_to_dv',header:{Supplier:'Payee'},lines:{'Item Description':'Particulars',Amount:'Amount'}},
 {from:'invoice',to:'dv',type:'invoice_to_dv',header:{Supplier:'Payee'},lines:{'Item Description':'Particulars',Amount:'Amount'}},
 {from:'dv',to:'lr',type:'dv_to_lr',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','DV No.':'Cash Advance per DV No.','Date':'DV Date'}},
 {from:'receipts',to:'lr',type:'receipts_to_lr',header:{'Receipt Reference':'Serial No.'},lines:{Particulars:'Particulars',Amount:'Amount'}},
 {from:'lr',to:'jev',type:'lr_to_jev',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','C. JEV No.':'JEV No.'},lines:{Particulars:'Accounts and Explanation',Amount:'Debit'}},
 {from:'jev',to:'sl',type:'jev_to_sl',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','JEV No.':'Account of'},lines:{'Accounts and Explanation':'Particulars',Debit:'Debit',Credit:'Credit'}},
 {from:'jev',to:'gl',type:'jev_to_gl',header:{'Entity Name':'Entity Name','Fund Cluster':'Fund Cluster','JEV No.':'Account Title'},computed:{section:1,fields:{Debit:{sum:{section:1,field:'Debit'}},Credit:{sum:{section:1,field:'Credit'}}}}}
];
