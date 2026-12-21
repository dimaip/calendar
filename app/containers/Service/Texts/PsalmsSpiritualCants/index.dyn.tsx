import React from 'react';
import { SectionLayout } from 'components/SectionLayout/SectionLayout';
import { makeIsEasterOffsetRange } from 'domain/getDayInfo';

import PsalmsSpiritualCantsMdx from './PsalmsSpiritualCants.mdx';

const PsalmsSpiritualCants = ({ date }): JSX.Element => {
    const props = { date, isEasterOffsetRange: makeIsEasterOffsetRange(date), SectionLayout };
    return <PsalmsSpiritualCantsMdx {...props} />;
};
export default PsalmsSpiritualCants;
