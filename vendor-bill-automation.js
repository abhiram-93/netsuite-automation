/**
 * Sample NetSuite User Event Script
 * Demonstrates Vendor Bill automation
 * Example only - not production code
 */

define([], function () {

    function beforeSubmit(context) {

        if (context.type !== context.UserEventType.CREATE) {
            return;
        }

        var vendorBill = context.newRecord;

        vendorBill.setValue({
            fieldId: 'custbody_review_required',
            value: true
        });

    }

    return {
        beforeSubmit: beforeSubmit
    };

});
