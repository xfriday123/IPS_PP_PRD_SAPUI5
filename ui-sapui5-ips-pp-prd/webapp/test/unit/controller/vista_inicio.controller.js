/*global QUnit*/

sap.ui.define([
	"nsipsppprd/uisapui5ipsppprd/controller/vista_inicio.controller"
], function (Controller) {
	"use strict";

	QUnit.module("vista_inicio Controller");

	QUnit.test("I should test the vista_inicio controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
