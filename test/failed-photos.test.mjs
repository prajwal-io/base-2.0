import assert from "node:assert/strict";
import test from "node:test";
import { rememberFailedPhoto } from "../src/lib/failed-photos.ts";

test("remembers each failed photo without clearing earlier failures", () => {
	const firstFailure = rememberFailedPhoto(new Set(), "/edition-1.jpg");
	const secondFailure = rememberFailedPhoto(firstFailure, "/edition-2.jpg");

	assert.deepEqual([...firstFailure], ["/edition-1.jpg"]);
	assert.deepEqual([...secondFailure], ["/edition-1.jpg", "/edition-2.jpg"]);
});
