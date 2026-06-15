import { QuartzPageTypePlugin, SortFn } from '@quartz-community/types';

interface TagPageOptions {
    sort?: SortFn;
    numPages?: number;
    /**
     * Prefix for generated tag page titles. Default: false
     * - `false`: bare tag name, e.g. "recipes"
     * - `true`: localized "Tag: " label, e.g. "Tag: recipes"
     * - a string: that literal prefix, e.g. "#" produces "#recipes"
     */
    prefixTags?: boolean | string;
}
declare const TagPage: QuartzPageTypePlugin<TagPageOptions>;

export { TagPage as T, type TagPageOptions as a };
