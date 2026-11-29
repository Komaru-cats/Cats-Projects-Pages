import { useRoute, useRouter } from 'vue-router';

/**
 * Synchronizes the active dataset version with the `?v=` URL query parameter.
 *
 * @param {(version: string) => Promise<void>} changeVersion - Store action that loads the requested version.
 * @returns Helpers to read the initial version from the URL and update both store and query on change.
 * @example
 * const { getQueryVersion, handleVersionChange } = useVersionQuerySync(changeVersion);
 */
export function useVersionQuerySync(
    changeVersion: (version: string) => Promise<void>
) {
    const route = useRoute();
    const router = useRouter();

    /**
     * Reads the initial dataset version from the current route query (`?v=`).
     *
     * @returns {string | undefined} Version string if present, otherwise undefined.
     */
    function getQueryVersion(): string | undefined {
        return typeof route.query.v === 'string' ? route.query.v : undefined;
    }

    /**
     * Loads the newly selected version and updates the `?v=` query parameter without pushing history.
     *
     * @param {string} newVersion - Selected dataset version string.
     * @returns {Promise<void>}
     */
    async function handleVersionChange(newVersion: string): Promise<void> {
        await changeVersion(newVersion);
        await router.replace({
            query: {
                ...route.query,
                v: newVersion,
            },
        });
    }

    return {
        getQueryVersion,
        handleVersionChange,
    };
}