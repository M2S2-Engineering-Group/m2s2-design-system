# @m2s2/utils

Framework-agnostic utility functions for the M²S² design system. Used by `@m2s2/ng-lib`,
`@m2s2/react-lib`, and `@m2s2/vue-lib` for shared data transforms, formatting, and config-building
logic.

## Installation

```bash
npm install @m2s2/utils
```

## Usage

```typescript
import { formatBlogDate, generateSlug, validateEmail } from '@m2s2/utils';
```

## Exports

| Export | Description |
|--------|-------------|
| `formatBlogDate`, `todayAsIsoDate` | Blog date formatting |
| `generateSlug` | URL-safe slug generation |
| `calcReadingTime` | Estimated reading time for blog content |
| `formatTagLabel` | Blog tag display formatting |
| `buildTimeSeriesChartConfig`, `buildRankedBarChartConfig` | Chart.js config builders |
| `BLOG_EDITOR_TOOLBAR` | Default blog editor toolbar configuration |
| `EMAIL_REGEX`, `validateEmail` | Email validation |
| `getStatusLabel` | Status badge label lookup |

`@m2s2/utils/testing` also exports fixture builders (`makeBlogCardConfig`, `makeNavbarConfig`, etc.)
for use in consuming apps' own tests.
