"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/design-system";

export function AboutLink() {
	const { t } = useLanguage();
	return (
		<Button asChild variant="ghost" size="sm" className="text-fg-muted hover:bg-surface-muted hover:text-fg">
			<Link href="/about">{t("navigation.about")}</Link>
		</Button>
	);
}
