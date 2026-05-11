import { useState, useEffect } from "react";

const STORAGE_KEY = "effectsDisabled";
const EFFECTS_DISABLED_BY_DEFAULT = false;
const EFFECTS_DISABLED_BY_DEFAULT_MOBILE = true;

export function theEffects() {
	const isMobile = window.matchMedia("(max-width: 767px)").matches;

	function getInitialState() {
		if (STORAGE_KEY in localStorage) {
			return localStorage.getItem(STORAGE_KEY) === "true";
		}
		if (isMobile && EFFECTS_DISABLED_BY_DEFAULT_MOBILE) return true;
		return EFFECTS_DISABLED_BY_DEFAULT;
	}

	const [effectsDisabled, setEffectsDisabled] = useState(getInitialState);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, effectsDisabled);
	}, [effectsDisabled]);

	function toggleEffects() {
		setEffectsDisabled((prev) => !prev);
	}

	return { effectsDisabled, toggleEffects };
}
