import {
	awards,
	certificatesData,
	personalInfo,
	projectsConfig,
	skillsConfig,
	testimonialsData,
	uiStrings,
	workExperience,
} from './config';
import {
	awardsVi,
	certificatesVi,
	personalInfoVi,
	projectsConfigVi,
	skillsConfigVi,
	testimonialsVi,
	uiStringsVi,
	workExperienceVi,
} from './config.vi';
import type { Locale } from './i18n';

/** Locale-aware bundle of the site's string/data config. */
export function configFor(lang: Locale) {
	if (lang === 'vi') {
		return {
			personalInfo: personalInfoVi,
			uiStrings: uiStringsVi,
			skillsConfig: skillsConfigVi,
			workExperience: workExperienceVi,
			projectsConfig: projectsConfigVi,
			certificatesData: certificatesVi,
			testimonialsData: testimonialsVi,
			awards: awardsVi,
		};
	}
	return {
		personalInfo,
		uiStrings,
		skillsConfig,
		workExperience,
		projectsConfig,
		certificatesData,
		testimonialsData,
		awards,
	};
}
