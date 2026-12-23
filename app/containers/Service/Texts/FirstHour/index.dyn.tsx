import { makeIsEasterOffsetRange } from 'domain/getDayInfo';

import React from 'react';
import { css } from 'emotion';
import useDay from 'hooks/useDay';
import Loader from 'components/Loader/Loader';
import ReadingsForService from 'containers/Readings/ReadingsForService';

import FirstHourMdx from './FirstHour.mdx';

const Readings = ({ readingsForService, day }) =>
    Boolean(day) ? (
        <div
            className={css`
                padding: 0 18px;
            `}
        >
            <ReadingsForService readingsForService={readingsForService} />
        </div>
    ) : (
        <Loader />
    );

import { SectionLayout } from 'components/SectionLayout/SectionLayout';
import { makeIsEasterOffsetRange } from 'domain/getDayInfo';

const FirstHour = ({ date }: { date: string }): JSX.Element => {
    const props = { date, isEasterOffsetRange: makeIsEasterOffsetRange(date), SectionLayout };
    const isEasterOffsetRange = makeIsEasterOffsetRange(date);
    const { data: day } = useDay(date);
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay();
    const greatLent = day?.fastName === 'Великий пост';

    const readingsForService = day?.readings?.['1-й час'];

    const readings = (
        <>
            <Readings readingsForService={readingsForService} day={day} />
        </>
    );

    const props = { date, isEasterOffsetRange, greatLent, dayOfWeek, day, readings };
    return <FirstHourMdx {...props} />;
};
export default FirstHour;
