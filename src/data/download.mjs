// Resolve at download time so new releases do not require a site rebuild.
export async function findInstaller(request = fetch) {
  for (let page = 1; page <= 5; page++) {
    const response = await request(
      `https://api.github.com/repos/coollabsio/Mixoto/releases?per_page=100&page=${page}`,
      { headers: { Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(10000) },
    );
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const releases = await response.json();
    for (const release of releases) {
      if (release.draft || release.prerelease) continue;
      const asset = release.assets.find((asset) =>
        /^Mixoto_[\d.]+_universal\.dmg$/.test(asset.name) &&
        asset.browser_download_url.toLowerCase().startsWith("https://github.com/coollabsio/mixoto/releases/download/"),
      );
      if (asset) return asset;
    }
    if (releases.length < 100) break;
  }
  throw new Error("No installer is available");
}
