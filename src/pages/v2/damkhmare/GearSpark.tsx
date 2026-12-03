import React from 'react';
import { GearSix } from '../../../icons/phosphorShim';

/** „ავტომატური პროგრამა“'s own sign (plan 2.0): a cog with a spark in its middle — not the plain ⚙ of the settings.
 *  Drawn in the text's colour; sized by its parent like the kit's icons (`[&_svg]:size-…`). */
export const GearSpark: React.FC<{ className?: string }> = ({ className }) => <GearSix aria-hidden className={className} />;
