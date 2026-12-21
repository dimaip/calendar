import React from 'react';

import PsalmsSpiritualCantsMdx from './PsalmsSpiritualCants.mdx';

import { SectionLayout } from 'components/SectionLayout/SectionLayout';
import { makeIsEasterOffsetRange } from 'domain/getDayInfo';

const PsalmsSpiritualCants = ({ date }: { date: string }): JSX.Element => {
    const props = { date, isEasterOffsetRange: makeIsEasterOffsetRange(date), SectionLayout };
    return <PsalmsSpiritualCantsMdx {...props} />;
};
export default PsalmsSpiritualCants;
