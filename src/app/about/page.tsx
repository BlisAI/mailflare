import { Button, PageHeader } from "@/design-system";
import { getServerTranslator } from "@/lib/i18n/server";
import { getHomeBranding } from "../home-server-utils";

const sourceRepository = "https://github.com/BlisAI/mailflare";

export default async function AboutPage() {
	const [t, branding] = await Promise.all([getServerTranslator(), getHomeBranding()]);

	return (
		<main className="safe-area min-h-dvh bg-canvas px-4 py-12">
			<div className="mx-auto max-w-xl space-y-6">
				<PageHeader title={t("navigation.about")} description={branding.appName} />
				<div className="flex flex-wrap items-center gap-2">
					<Button asChild variant="outline">
						<a href={sourceRepository}>{t("about.source")}</a>
					</Button>
					<Button asChild variant="ghost">
						<a href={`${sourceRepository}/blob/main/LICENSE`}>GNU AGPL-3.0</a>
					</Button>
				</div>
			</div>
		</main>
	);
}
