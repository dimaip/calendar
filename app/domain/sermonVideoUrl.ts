export default function getSermonVideoUrl(value?: string | null): string | undefined {
    if (!value || !/^https:\/\/(?:vk\.ru|vk\.com|vkvideo\.ru)\/video_ext\.php\?/i.test(value)) {
        return undefined;
    }

    const url = new URL(value);
    if (/^-?\d+$/.test(url.searchParams.get('oid') || '') && /^\d+$/.test(url.searchParams.get('id') || '')) {
        return value;
    }

    return undefined;
}
