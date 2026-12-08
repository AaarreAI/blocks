import React from 'react';
import {Analytics} from '@vercel/analytics/react';

export const decorators = [
    Story => (
        <>
            <Story />
            <Analytics />
        </>
    ),
];
