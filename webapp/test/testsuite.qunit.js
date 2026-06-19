sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.ui5next.crm",
		defaults: {
			page: "ui5://test-resources/com/ui5next/crm/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/ui5next/crm/",
				never: "test-resources/com/ui5next/crm/"
			},
			loader: {
				paths: {
					"com/ui5next/crm": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.ui5next.crm"
			},
			"integration/opaTests": {
				title: "Integration tests for com.ui5next.crm"
			}
		}
	};
});
