sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"robertpatterson146/customermessages/test/integration/pages/CustomerMessageList",
	"robertpatterson146/customermessages/test/integration/pages/CustomerMessageObjectPage"
], function (JourneyRunner, CustomerMessageList, CustomerMessageObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('robertpatterson146/customermessages') + '/test/flpSandbox.html#robertpatterson146customermess-tile',
        pages: {
			onTheCustomerMessageList: CustomerMessageList,
			onTheCustomerMessageObjectPage: CustomerMessageObjectPage
        },
        async: true
    });

    return runner;
});

