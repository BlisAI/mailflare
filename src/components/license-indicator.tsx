import { Button } from "@/design-system";

export function LicenseIndicator() {
	return (
		<Button asChild variant="ghost" size="sm">
			<a href="https://github.com/BlisAI/mailflare" target="_blank" rel="noreferrer">
				Source code (AGPL-3.0)
			</a>
		</Button>
	);
}
