sap.ui.define(["./BaseController", "sap/m/MessageBox"], function (BaseController, MessageBox) {
	"use strict";

	return BaseController.extend("com.ui5next.crm.controller.Main", {
		sayHello: function () {
			MessageBox.show("Hello World!");
		}
	});
});
